import * as THREE from "three";
import type { StageState } from "../canvas/PointCloudHero";
import { world, dust } from "./artwork";
import { latitude, step, wrap } from "./atlas";

const { clamp, smoothstep } = THREE.MathUtils;
const { sin, cos, abs, round } = Math;

function mapPins(root: HTMLElement) {
  return Array.from(root.querySelectorAll<HTMLButtonElement>("[data-pin]"), (button, i) => {
    const angle = i * step;
    const lat = latitude(i);
    const point = new THREE.Vector3(sin(angle) * cos(lat), sin(lat), cos(angle) * cos(lat));
    return { button, point };
  });
}

export function renderStage(canvas: HTMLCanvasElement, state: StageState) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const root = canvas.parentElement!;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, .04, 26);
  camera.position.z = 4.6;
  const stars = dust(3600, false);
  const model = world();
  const { group, surface } = model;
  scene.add(group, stars);
  const pins = mapPins(root);
  const portrait = matchMedia("(max-aspect-ratio: 1/1)");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = new THREE.Vector2();
  const drift = new THREE.Vector2();
  const location = new THREE.Vector3();
  let elapsed = 0, last = 0, ticket = 0, ratio = 1, light = 0;
  let covered = false, offscreen = false, skipClick = false;
  let longitude = 0, pitch = latitude(0), target = 0, velocity = 0;
  let active = 0;
  let focus: StageState["focus"];
  let drag: { x: number; y: number; moved: number; time: number } | null = null;

  function project() {
    const width = canvas.clientWidth, height = canvas.clientHeight;
    pins.forEach(({ button, point }, i) => {
      location.copy(point).applyMatrix4(surface.matrixWorld);
      const facing = (location.z - group.position.z) / group.scale.x;
      const visible = facing > .25;
      button.hidden = !visible;
      if (!visible) return;
      location.project(camera);
      const x = (location.x + 1) * .5 * width;
      const y = (1 - location.y) * .5 * height;
      button.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0)";
      button.style.opacity = String(smoothstep(facing, .25, .49));
      button.dataset.side = x > width - 310 ? "left" : "right";
      button.dataset.near = String(i !== active && width > 900 && facing > .43);
      button.style.setProperty("--shift", Math.max(0, 152 - x) + Math.min(0, width - 152 - x) + "px");
    });
  }

  function draw(now: number) {
    ticket = 0;
    if (document.hidden || covered || offscreen) return;
    const dt = last ? Math.min((now - last) / 1000, .09) : 0;
    last = now;
    const reduced = motion.matches;
    const play = !reduced && !state.paused;
    const aiming = root.matches(":has([data-pin]:hover, [data-pin]:focus-visible)");
    if (play) elapsed += dt;
    const ease = reduced ? 1 : 1 - Math.exp(-7.4 * dt);
    if (focus !== state.focus) {
      focus = state.focus;
      if (focus !== undefined) {
        const turn = Math.PI * 2;
        target = focus.index * step + round((longitude - focus.index * step) / turn) * turn;
      }
    }
    if (!drag) {
      if (play) {
        if (!aiming && elapsed > 1.8) longitude += dt * .126;
        target = longitude;
      } else {
        longitude += (target - longitude) * ease;
      }
    }
    const nearest = wrap(round(longitude / step));
    if (nearest !== active) {
      active = nearest;
      if (play || drag || abs(longitude - target) < step * .5) state.onSelect?.(active);
    }
    const tilt = latitude(active) * (play ? .42 : 1);
    if (!drag) pitch += (tilt - pitch) * ease;
    drift.lerp(pointer, reduced || aiming ? 0 : 1 - Math.exp(-5 * dt));
    const intro = !play || drag ? 0 : .64 * (1 - smoothstep(elapsed, 0, 1.7)) ** 2;

    const sky = stars.material.uniforms;
    sky.time.value = elapsed;
    sky.light.value = light;
    sky.ratio.value = ratio;
    stars.rotation.set(drift.y * .038, elapsed * .018 + drift.x * .055 - longitude * .24, longitude * .05);
    stars.position.z = Math.min(1.8, abs(target - longitude));
    model.animate(elapsed, light, ratio);
    const zoom = Math.min(1, abs(target - longitude));
    const scale = Math.min(1.02, camera.aspect * (portrait.matches ? 1.23 : .76));
    group.scale.setScalar(scale * (1 - .06 * zoom));
    surface.rotation.set(pitch + drift.y * .16, -longitude + drift.x * .2 - intro, .04 * drift.x);
    group.position.set(drift.x * .04, -drift.y * .04, intro * .6);
    renderer.render(scene, camera);
    project();
    if (play ||
      (!drag && (abs(target - longitude) + abs(tilt - pitch) > .0008)) ||
      (!reduced && !aiming && drift.distanceTo(pointer) > .001)) update();
  }

  function update() {
    if (!ticket && !covered && !offscreen && !document.hidden) ticket = requestAnimationFrame(draw);
  }
  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    ratio = Math.min(devicePixelRatio, 1.75, Math.sqrt(2400000 / (width * height)));
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    camera.setViewOffset(width, height, portrait.matches ? 0 : -.205 * width, -.018 * height, width, height);
    update();
  }
  function syncPage() {
    covered = !!document.querySelector("dialog[open]");
    light = Number(document.documentElement.dataset.theme === "light");
    update();
  }
  function down(e: PointerEvent) {
    if (!e.isPrimary || e.button !== 0) return;
    (e.target as Element).setPointerCapture(e.pointerId);
    drag = { x: e.clientX, y: e.clientY, moved: 0, time: e.timeStamp };
    velocity = 0;
    skipClick = false;
    target = longitude;
  }
  function move(e: PointerEvent) {
    if (!e.isPrimary || covered || offscreen) return;
    if (e.pointerType === "mouse") pointer.set(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1);
    if (drag) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      const amount = 4.4 / Math.min(innerHeight, innerWidth);
      longitude -= dx * amount;
      target = longitude;
      pitch = clamp(pitch + dy * amount, -.99, .99);
      velocity = clamp(-dx * amount * 1000 / Math.max(12, e.timeStamp - drag.time), -6, 6);
      drag = { x: e.clientX, y: e.clientY, moved: drag.moved + Math.hypot(dx, dy), time: e.timeStamp };
      if (drag.moved >= 5 && !state.paused) state.onPause?.();
    }
    update();
  }
  function up(e: PointerEvent) {
    if (!drag || !e.isPrimary) return;
    skipClick = drag.moved >= 5;
    const coast = motion.matches || e.timeStamp - drag.time > 95 || !skipClick ? 0 : velocity * .14;
    target = round((longitude + coast) / step) * step;
    drag = null;
    update();
  }
  function cancelDragClick(e: MouseEvent) {
    if (skipClick && e.detail) {
      e.stopPropagation();
      skipClick = false;
    }
  }
  const visibility = new IntersectionObserver(([entry]) => {
    offscreen = !entry.isIntersecting;
    update();
  });
  visibility.observe(canvas);
  const observer = new MutationObserver(syncPage);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "open"], subtree: true });
  const bounds = new ResizeObserver(resize);
  bounds.observe(canvas);
  motion.addEventListener("change", update);
  document.addEventListener("visibilitychange", syncPage);
  root.addEventListener("pointerdown", down);
  window.addEventListener("pointermove", move);
  root.addEventListener("pointerup", up);
  root.addEventListener("pointercancel", up);
  root.addEventListener("click", cancelDragClick, true);
  syncPage();
  resize();
  return {
    update,
    dispose() {
      cancelAnimationFrame(ticket);
      observer.disconnect();
      visibility.disconnect();
      bounds.disconnect();
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", syncPage);
      root.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      root.removeEventListener("pointerup", up);
      root.removeEventListener("pointercancel", up);
      root.removeEventListener("click", cancelDragClick, true);
      scene.traverse(object => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Line || object instanceof THREE.Points) {
          object.geometry.dispose();
          object.material.dispose();
        }
      });
      renderer.dispose();
    },
  };
}
