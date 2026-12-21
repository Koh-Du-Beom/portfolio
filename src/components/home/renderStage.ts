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

export function renderStage(canvas: HTMLCanvasElement, state: StageState, onReady: () => void) {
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
  let firstFrame = true, reveal = 0;
  let covered = false, offscreen = false, skipClick = false;
  let longitude = 0, pitch = 0, tilt = 0, target = 0, velocity = 0;
  let active = 0;
  let focus: StageState["focus"];
  let flight: { elapsed: number; longitude: number; pitch: number; zoom: number } | undefined;
  let zoom = 0;
  let drag: { x: number; y: number; moved: number; time: number } | null = null;

  function project() {
    const width = canvas.clientWidth, height = canvas.clientHeight;
    const top = canvas.offsetTop, middle = root.clientHeight / 2;
    const left = portrait.matches ? 156 : Math.min(width - 156, width * .42 + 156);
    pins.forEach(({ button, point }) => {
      location.copy(point).applyMatrix4(surface.matrixWorld);
      const facing = (location.z - group.position.z) / group.scale.x;
      const visible = facing > .22;
      button.toggleAttribute("hidden", !visible);
      if (!visible) return;
      location.project(camera);
      const x = (location.x + 1) * .5 * width;
      const y = (1 - location.y) * .5 * height + top;
      button.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)`;
      button.style.opacity = String(smoothstep(facing, .22, .5));
      button.style.setProperty("--depth", String(.7 + .3 * facing));
      button.style.setProperty("--shift", (clamp(x, left, width - 156) - x) + "px");
      button.toggleAttribute("data-below", y < middle);
      button.toggleAttribute("inert", facing < .36);
    });
  }

  function frameGlobe() {
    // Keep the resting composition, then bring the selected point to screen center.
    const width = root.clientWidth, height = root.clientHeight;
    const center = smoothstep(zoom, 0, .72);
    const left = portrait.matches ? 0 : -.205 * width * (1 - center);
    const top = THREE.MathUtils.lerp(canvas.offsetTop - .018 * height, (height - canvas.clientHeight) / 2, center);
    camera.setViewOffset(width, height, left, top, width, canvas.clientHeight);
    const radius = Math.min(1.02, camera.aspect * (portrait.matches ? 1.23 : .76));
    group.scale.setScalar(radius);
    // Interpolate distance to the surface so the last meters remain smooth.
    camera.position.z = radius + (4.6 - radius) * Math.pow(.075, smoothstep(zoom, 0, 1));
    root.style.setProperty("--approach", String(center));
    root.toggleAttribute("data-approach", zoom > .12);
  }

  function draw(now: number) {
    ticket = 0;
    if (!firstFrame && (document.hidden || covered || (offscreen && !state.focus?.landing))) return;
    const dt = last ? Math.min((now - last) / 1000, .09) : 0;
    last = now;
    const reduced = motion.matches;
    const play = !reduced && !state.paused;
    const aiming = root.matches(":has([data-pin]:is(:hover,:focus-visible,[data-preview=true]))");
    if (play) elapsed += dt;
    const ease = reduced ? 1 : 1 - Math.exp(-7.4 * dt);
    const previousZoom = zoom;
    if (focus !== state.focus) {
      focus = state.focus;
      flight = focus?.landing ? { elapsed: 0, longitude, pitch, zoom } : undefined;
      if (focus !== undefined) {
        // Keep the outgoing pin lit until its dialog has folded back into it.
        if (focus.landing) state.onSelect(focus.index);
        const turn = Math.PI * 2;
        target = focus.index * step + round((longitude - focus.index * step) / turn) * turn;
        tilt = latitude(focus.index);
      }
    }
    let arrived = false;
    if (flight) {
      // Cap each step so a slow GPU cannot skip the approach in one frame.
      flight.elapsed += dt;
      const returning = flight.zoom > .5;
      const t = reduced || offscreen ? 1 : Math.min(1, flight.elapsed / (returning ? 1.25 : 1));
      arrived = t === 1;
      const turn = smoothstep(t, returning ? .16 : 0, returning ? .68 : .58);
      longitude = THREE.MathUtils.lerp(flight.longitude, target, turn);
      pitch = THREE.MathUtils.lerp(flight.pitch, tilt, turn);
      const approach = returning ? .34 : .08;
      zoom = reduced ? 0 : flight.zoom * Math.max(0, 1 - t / approach) + Math.max(0, (t - approach) / (1 - approach));
      drift.multiplyScalar(1 - turn);
    } else if (!drag) {
      zoom = reduced ? 0 : Math.max(0, zoom - dt / .88);
      if (play) {
        if (!aiming) longitude += dt * .126;
        target = longitude;
        tilt = 0;
      } else {
        longitude += (target - longitude) * ease;
      }
      if (previousZoom > 0 && !focus && !play) {
        // Let the camera clear the surface before tilting away from the selected pin.
        const centered = smoothstep(zoom, 0, .58);
        pitch = latitude(active) * centered;
        drift.copy(pointer).multiplyScalar(reduced ? 0 : 1 - centered);
      } else if (zoom < .65) {
        pitch += (tilt - pitch) * ease;
      }
    }
    const nearest = wrap(round(longitude / step));
    if (nearest !== active) {
      active = nearest;
      if (play || drag || abs(longitude - target) < step * .5) state.onSelect(active);
    }
    if (!flight && zoom === 0) drift.lerp(pointer, reduced || aiming ? 0 : 1 - Math.exp(-5 * dt));
    root.toggleAttribute("data-turning", !drag && abs(target - longitude) + abs(tilt - pitch) > .025);

    const sky = stars.material.uniforms;
    sky.time.value = elapsed;
    sky.light.value = light;
    sky.ratio.value = ratio;
    stars.rotation.set(drift.y * .038, elapsed * .018 + drift.x * .055 - longitude * .24, longitude * .05);
    model.animate(elapsed, light, ratio);
    surface.rotation.set(pitch + drift.y * .16, -longitude + drift.x * .2, .04 * drift.x);
    group.position.set(drift.x * .04, -drift.y * .04, 0);
    if (zoom !== previousZoom) frameGlobe();
    renderer.render(scene, camera);
    project();
    if (arrived && focus) {
      flight = undefined;
      // Pull back along the same longitude with neighboring pins in view.
      tilt = 0;
      pins[focus.index].button.focus({ preventScroll: true });
      state.onLand(focus.index);
    }
    // Reveal only after the browser has had a chance to composite the first render.
    if (firstFrame) {
      firstFrame = false;
      reveal = requestAnimationFrame(onReady);
    }
    if (flight || zoom > 0 || play ||
      (!drag && (abs(target - longitude) + abs(tilt - pitch) > .0008)) ||
      (!reduced && !aiming && drift.distanceTo(pointer) > .001)) update();
  }

  function update() {
    if (!ticket && (firstFrame || (!covered && (!offscreen || state.focus?.landing) && !document.hidden))) ticket = requestAnimationFrame(draw);
  }
  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    ratio = Math.min(devicePixelRatio, 1.75, Math.sqrt(2400000 / (width * height)));
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    frameGlobe();
    // A resize clears the canvas even when a dialog has paused the frame loop.
    if (covered && zoom > 0) {
      renderer.render(scene, camera);
      project();
    }
    update();
  }
  function syncPage() {
    if (covered) last = 0;
    covered = !!document.querySelector("dialog[open]");
    light = Number(document.documentElement.dataset.theme === "light");
    update();
  }
  function down(e: PointerEvent) {
    if (!e.isPrimary || e.button !== 0 || state.focus?.landing) return;
    ((e.target as Element).closest("[data-pin]") ?? root).setPointerCapture(e.pointerId);
    drag = { x: e.clientX, y: e.clientY, moved: 0, time: e.timeStamp };
    velocity = 0;
    skipClick = false;
  }
  function move(e: PointerEvent) {
    if (!e.isPrimary || covered || offscreen) return;
    if (e.pointerType === "mouse") pointer.set(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1);
    if (drag) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      const moved = drag.moved + Math.hypot(dx, dy);
      if (moved < 5) return;
      if (!root.hasAttribute("data-dragging")) {
        root.toggleAttribute("data-dragging", true);
        state.onPause();
      }
      const amount = 4.4 / Math.min(innerHeight, innerWidth);
      longitude -= dx * amount;
      target = longitude;
      tilt = pitch = clamp(pitch + dy * amount, -.55, .55);
      velocity = clamp(-dx * amount * 1000 / Math.max(12, e.timeStamp - drag.time), -6, 6);
      drag = { x: e.clientX, y: e.clientY, moved, time: e.timeStamp };
    }
    update();
  }
  function up(e: PointerEvent) {
    if (!drag || !e.isPrimary) return;
    skipClick = drag.moved >= 5;
    const coast = motion.matches || e.timeStamp - drag.time > 95 || !skipClick ? 0 : velocity * .14;
    if (skipClick) target = longitude + coast;
    root.removeAttribute("data-dragging");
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
  bounds.observe(root);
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
      cancelAnimationFrame(reveal);
      root.removeAttribute("data-dragging");
      root.removeAttribute("data-turning");
      root.removeAttribute("data-approach");
      root.style.removeProperty("--approach");
      pins.forEach(({ button }) => {
        button.hidden = false;
        button.inert = false;
        button.removeAttribute("style");
      });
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
