"use client";

import Image from "next/image";
import { type CSSProperties, type PointerEvent, type ReactNode, useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from "react";
import { usePresence, useReducedMotion } from "framer-motion";
import {
  FiArrowLeft, FiArrowUpRight, FiChevronDown, FiMaximize2, FiPause, FiPlay, FiX,
} from "react-icons/fi";
import ProjectLogo from "@/components/home/ProjectLogo";
import type { Project } from "@/data/projects";
import { presentations } from "@/data/presentations";
import { skillIcons } from "@/data/skill-icons";
import { troubleshooting } from "@/data/troubleshooting";
import ProjectArt, { Measurement, type ProjectMedia } from "./ProjectArt";
import styles from "./ProjectModal.module.css";

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
  initialCase?: string;
  children?: ReactNode;
}

function Delegation() {
  return (
    <div className={styles.delegation}>
      <strong>Claude Opus</strong>
      <p>협회 정책과 API 명세를 검토하고 변경 범위 결정</p>
      <dl>
        {[
          ["구조 설계", "Opus", "기능 경계와 수정 파일 지정"],
          ["API 연동", "Sonnet", "응답 타입과 조회 훅 작성"],
          ["UI 구현", "Sonnet", "사용자 입력과 화면 상태 처리"],
          ["상태 관리", "Sonnet", "공유 값과 초기화 시점 결정"],
          ["품질 검수", "Haiku", "모듈 참조 확인과 타입 검사 요약"],
        ].map(([role, model, task]) => (
          <div key={role}><dt>{role}</dt><dd>{model}</dd><dd>{task}</dd></div>
        ))}
      </dl>
    </div>
  );
}

export function Gallery({ project, initialCase, autoPlay = false }: {
  project: ProjectMedia;
  initialCase?: string;
  autoPlay?: boolean;
}) {
  const shots = project.screenshots ?? [];
  const measurement = project.id === "dpre-front";
  const delegation = project.id === "korea-slope";
  const count = shots.length + (measurement || delegation ? 1 : 0);
  const [index, setIndex] = useState(() => {
    if (!initialCase) return 0;
    if (measurement && initialCase === "measurement") return shots.length;
    if (delegation && initialCase === "roles") return shots.length;
    return Math.max(0, shots.findIndex(shot => shot.caseId === initialCase));
  });
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const dragged = useRef(false);
  const viewer = useRef<HTMLDialogElement>(null);
  const gallery = useRef<HTMLElement>(null);
  const [expanded, setExpanded] = useState(false);
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(autoPlay && !initialCase && !reduced);
  const [hovered, setHovered] = useState(false);
  const rotating = count > 1 && playing && !hovered && !expanded;
  const shot = shots[index];
  const duration = shot?.src.endsWith(".gif") ? 16000 : 6000;
  const labelAt = (i: number) => shots[i]?.label ?? (measurement ? "거리 측정 예시" : "AI 역할 분담");
  const caption = shot?.caption ?? (measurement
    ? "측정점을 좌우로 끌거나 방향키로 옮겨 보세요."
    : "Claude Code에 역할별로 작업을 맡긴 예시");

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setTimeout(() => setIndex((index + 1) % count), duration);
    return () => window.clearTimeout(timer);
  }, [rotating, count, index, duration]);

  useLayoutEffect(() => {
    if (expanded) viewer.current?.showModal();
  }, [expanded]);

  function select(next: number) {
    setPlaying(false);
    setIndex(next);
  }

  function endDrag(e: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (start?.id !== e.pointerId) return;
    drag.current = null;
    e.currentTarget.style.removeProperty("translate");
    if (e.type === "pointercancel") return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) select((index - Math.sign(dx) + count) % count);
  }

  if (!count) return <div className={styles.illustration}><ProjectArt project={project} /></div>;

  const renderGallery = (large: boolean) => (
    <figure ref={large ? undefined : gallery} className={styles.gallery}
      aria-label={count > 1 ? "프로젝트 자료, 좌우로 밀거나 방향키로 넘기기" : "프로젝트 자료"}
      tabIndex={count > 1 ? 0 : -1}
      onKeyDown={e => {
        if (count < 2 || e.altKey || e.ctrlKey || e.metaKey) return;
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        const next = (index + (e.key === "ArrowRight" ? 1 : -1) + count) % count;
        const dots = (e.target as Element).closest('[role="group"]');
        if (dots) dots.querySelectorAll("button")[next].focus({ preventScroll: true });
        else e.currentTarget.focus({ preventScroll: true });
        select(next);
      }}>
      {large && (
        <button className={styles.closeViewer} aria-label="확대 보기 닫기" onClick={() => viewer.current?.close()}>
          <FiX aria-hidden />
        </button>
      )}
      <div className={styles.frame}
        onPointerEnter={e => { if (e.pointerType === "mouse") setHovered(true); }}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setPlaying(false)}>
        <div className={styles.slide} key={index}
          onPointerDown={e => {
            if (count < 2 || !e.isPrimary || e.button !== 0) return;
            if ((e.target as Element).closest('[role="slider"]')) return;
            dragged.current = false;
            drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
            (e.target as Element).setPointerCapture(e.pointerId);
          }}
          onPointerMove={e => {
            if (drag.current?.id !== e.pointerId) return;
            const dx = e.clientX - drag.current.x;
            if (Math.abs(dx) > 6) dragged.current = true;
            if (dragged.current) e.currentTarget.style.translate = dx * .4 + "px";
          }}
          onPointerUp={endDrag} onPointerCancel={endDrag}>
          {shot ? (
            <button className={styles.photo} aria-haspopup={large ? undefined : "dialog"}
              aria-label={large ? "사진 축소" : labelAt(index) + " 크게 보기"}
              onClick={e => {
                if (dragged.current && e.detail > 0) return;
                if (large) viewer.current?.close();
                else { setPlaying(false); setExpanded(true); }
              }}>
              <Image src={shot.src} alt={caption} width={shot.width} height={shot.height} draggable={false}
                loading="eager" unoptimized={large || shot.src.endsWith(".gif")}
                sizes="(max-width: 880px) 92vw, (max-width: 1300px) 45vw, 560px" />
              {!large && <FiMaximize2 aria-hidden />}
            </button>
          ) : measurement ? <Measurement /> : <Delegation />}
        </div>
      </div>
      <figcaption>
        {count > 1 ? (
          <>
            <span aria-live={rotating ? "off" : "polite"} aria-atomic="true">
              <strong>{labelAt(index)}</strong>
              <span className="sr-only"> {count}장 중 {index + 1}번째</span>
              <small>{caption}</small>
            </span>
            <span className={styles.dots} role="group" aria-label="자료 선택">
              {Array.from({ length: count }, (_, i) => (
                <button key={i} aria-label={`${i + 1}번째 자료, ${labelAt(i)}`} title={labelAt(i)}
                  aria-current={i === index ? "true" : undefined} onClick={() => select(i)} />
              ))}
            </span>
            {!large && (
              <button className={styles.play} aria-label={playing ? "자동 전환 일시 정지" : "자동 전환 시작"}
                onClick={() => setPlaying(!playing)}>
                {playing ? <FiPause aria-hidden /> : <FiPlay aria-hidden />}
              </button>
            )}
          </>
        ) : caption}
      </figcaption>
    </figure>
  );

  return (
    <>
      {renderGallery(false)}
      <dialog ref={viewer} className={styles.viewer} aria-label="프로젝트 자료 확대 보기"
        onCancel={e => e.stopPropagation()}
        onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
        onClose={() => {
          setExpanded(false);
          gallery.current?.focus({ preventScroll: true });
        }}>
        {expanded && renderGallery(true)}
      </dialog>
    </>
  );
}

export default function ProjectModal({ project, onClose, initialCase, children }: ProjectModalProps) {
  const [present, safeToRemove] = usePresence();
  const dialog = useRef<HTMLDialogElement>(null);
  const reader = useRef<HTMLDivElement>(null);
  const target = useRef<HTMLElement>(null);
  const cases = troubleshooting[project.id] ?? [];
  const selected = cases.find(item => item.id === initialCase);
  useLayoutEffect(() => {
    const modal = dialog.current!;
    const pin = document.querySelector<HTMLElement>(`#home [data-approach] [data-pin="${project.id}"] [data-logo]`);
    let bounds: ResizeObserver | undefined;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (pin) modal.dataset.landing = "pending";
    modal.showModal();
    if (pin) {
      const logo = modal.querySelector<HTMLElement>("header [data-logo]")!;
      // Keep both ends of the animation aligned across resizes and orientation changes.
      const align = () => {
        const from = pin.getBoundingClientRect();
        const panel = modal.getBoundingClientRect();
        const x = from.left + from.width / 2 - panel.left;
        const y = from.top + from.height / 2 - panel.top;
        const radius = Math.hypot(Math.max(x, panel.width - x), Math.max(y, panel.height - y));
        modal.style.setProperty("--origin", `${x}px ${y}px`);
        modal.style.setProperty("--radius", `${from.width / 2}px`);
        modal.style.setProperty("--full-radius", `${radius}px`);
        modal.style.setProperty("--pin-x", `${x - modal.clientLeft - logo.offsetLeft - logo.offsetWidth / 2}px`);
        modal.style.setProperty("--pin-y", `${y - modal.clientTop - logo.offsetTop - logo.offsetHeight / 2}px`);
        modal.style.setProperty("--pin-scale", String(from.width / logo.offsetWidth));
      };
      align();
      bounds = new ResizeObserver(align);
      bounds.observe(modal);
      bounds.observe(pin);
    }
    const region = reader.current!;
    (target.current ?? region.querySelector("figure") ?? region).focus({ preventScroll: true });
    target.current?.scrollIntoView({ block: "start", behavior: "instant" });
    return () => {
      bounds?.disconnect();
      modal.close();
      document.body.style.overflow = overflow;
    };
  }, [project.id]);

  // Start once the dialog's final layout and focus have settled.
  useEffect(() => {
    const modal = dialog.current!;
    if (modal.dataset.landing === "pending") modal.dataset.landing = "ready";
  }, [project.id]);

  // Keep the native dialog open (and the globe still) until the logo reaches its pin.
  const finishExit = useEffectEvent(() => safeToRemove?.());
  useLayoutEffect(() => {
    if (present) return;
    const modal = dialog.current!;
    const names = [styles.unfold, styles.dock, styles.shade];
    const animations = modal.getAnimations({ subtree: true }).filter(animation =>
      animation instanceof CSSAnimation && names.includes(animation.animationName)
    );
    for (const animation of animations) animation.reverse();
    Promise.allSettled(animations.map(animation => animation.finished)).then(finishExit);
    return () => {
      // Forward can restore the same project before Back has finished.
      if (modal.open) for (const animation of animations) animation.reverse();
    };
  }, [present]);

  return (
    <dialog ref={dialog} className={styles.modal} aria-labelledby="project-title" inert={!present}
      style={{ "--tint": presentations[project.id].color } as CSSProperties}
      onCancel={event => { event.preventDefault(); if (present) onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <header className={styles.toolbar}>
        <ProjectLogo id={project.id} />
        <div>
          <h2 id="project-title">{project.title}</h2>
          <p>{project.organization} <span>{project.period}</span></p>
        </div>
        {project.links && (
          <nav aria-label="프로젝트 링크" className={styles.links}>
            {project.links.map(({ label, href }) => (
              <a key={href} target="_blank" rel="noreferrer" href={href}>{label}<FiArrowUpRight aria-hidden /></a>
            ))}
          </nav>
        )}
        <button onClick={onClose} aria-label="닫기"><FiX aria-hidden /></button>
      </header>
      <div ref={reader} className={styles.reader} tabIndex={0} role="region" aria-label="프로젝트 상세">
        <div className={styles.layout}>
          <div className={styles.media}>
            <Gallery project={project} initialCase={initialCase} autoPlay />
            <section className={styles.stack}>
              <h3>사용 기술</h3>
              <dl>
                {project.stack.map(([group, tools]) => (
                  <div key={group}>
                    <dt>{group}</dt>
                    <dd>{tools.map(tool => <span key={tool}>{skillIcons[tool]}{tool}</span>)}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
          <article className={styles.overview}>
            <div className={styles.intro}>
              <p>{project.role}</p>
              <p>{project.description}</p>
            </div>
            {project.outcomes && (
              <dl className={styles.outcomes} aria-label="주요 성과">
                {project.outcomes.map(([label, value, context]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                    {context && <dd>{context}</dd>}
                  </div>
                ))}
              </dl>
            )}
            <section className={styles.work}>
              <h3>주요 기여</h3>
              <dl>
                {project.contributions.map(([label, text]) => (
                  <div key={label}><dt>{label}</dt><dd>{text}</dd></div>
                ))}
              </dl>
            </section>
            {cases.length > 0 && (
              <section className={styles.cases}>
                <h3>{project.caseHeading}</h3>
                {cases.map((item, i) => (
                  <details key={item.id} open={selected ? item === selected : i === 0}>
                    <summary ref={selected === item ? target : undefined}>
                      {item.title}<FiChevronDown aria-hidden />
                    </summary>
                    <dl>
                      {item.rows.map(([label, text]) => (
                        <div key={label}><dt>{label}</dt><dd>{text}</dd></div>
                      ))}
                    </dl>
                  </details>
                ))}
              </section>
            )}
          </article>
        </div>
      </div>
      {children && (
        <nav className={styles.explore} aria-label="프로젝트 둘러보기">
          <button type="button" onClick={onClose}><FiArrowLeft aria-hidden /> 행성으로</button>
          {children}
        </nav>
      )}
    </dialog>
  );
}
