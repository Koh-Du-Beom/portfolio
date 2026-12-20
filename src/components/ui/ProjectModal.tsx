"use client";

import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "framer-motion";
import { FiArrowLeft, FiArrowRight, FiFileText, FiRotateCcw, FiX } from "react-icons/fi";
import type { Project } from "@/data/projects";
import { presentations, type Presentation } from "@/data/presentations";
import { troubleshooting, type ProjectCase } from "@/data/troubleshooting";
import ProjectArt from "./ProjectArt";
import styles from "./ProjectModal.module.css";

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
  initialCase?: string;
}

function Result({ story, project }: { story: Presentation; project: Project }) {
  const digits = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const { value, unit, note, comparison, result } = story;
  const diagram = project.id === "korea-slope" ? project.screenshots?.[2] : undefined;
  const approximate = ["skala", "capstone", "korea-slope"].includes(project.id);

  useEffect(() => {
    if (reduce) return;
    const counter = animate(0, value, {
      duration: 1.15, ease: [.18, .84, .27, 1],
      onUpdate(n) {
        if (digits.current) digits.current.textContent = Math.round(n).toLocaleString("ko-KR");
      },
    });
    return () => counter.stop();
  }, [value, reduce]);

  return (
    <div className={styles.outcome}>
      <div className={styles.result}>
        <h3>{result}</h3>
        <strong aria-label={(approximate ? "약 " : "") + value + unit}>
          {approximate && <small>약</small>}
          <span ref={digits} aria-hidden>{value.toLocaleString("ko-KR")}</span>{unit}
        </strong>
        <p>{note}</p>
        {project.links?.map(({ label, href }) => (
          <a key={href} target="_blank" rel="noreferrer" href={href}>{label} ↗</a>
        ))}
      </div>
      {diagram ? (
        <a href={diagram.src} target="_blank" rel="noreferrer" className={styles.diagram}>
          <Image src={diagram.src} alt={diagram.caption} width={diagram.width} height={diagram.height}
            sizes="(max-width: 760px) 88vw, 46vw" />
          <span>작업 흐름 원본 보기 ↗</span>
        </a>
      ) : comparison ? (
        <div className={styles.comparison}>
          <div>{comparison[0]}<i /></div>
          <div>{comparison[1]}<i style={{ width: comparison[2] * 100 + "%" }} /></div>
        </div>
      ) : project.id === "dpre-front" ? (
        <div className={styles.reports} aria-hidden>
          {Array.from({ length: value }, (_, i) => (
            <span key={i} style={{ "--i": i } as CSSProperties}><b>PDF</b><i /><i /><i /><i /></span>
          ))}
        </div>
      ) : (
        <div className={styles.burst} aria-hidden>
          {Array.from({ length: 54 }, (_, i) => (
            <i key={i} style={{ "--i": i } as CSSProperties} />
          ))}
        </div>
      )}
    </div>
  );
}

function Walkthrough({ project, story }: { project: Project; story: Presentation }) {
  const [step, setStep] = useState(project.id === "dpre-front" ? 2 : 0);
  return (
    <div className={styles.walkthrough}>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>{story.name}</p>
        <h3 className={styles.subtitle}>{story.process}</h3>
        <div className={styles.options} role="group" aria-label={story.process}>
          {story.steps.map(([label], i) => (
            <button key={label} aria-pressed={step === i} onClick={() => setStep(i)}>{label}</button>
          ))}
        </div>
        <p className={styles.explanation} key={step} aria-live="polite">{story.steps[step][1]}</p>
      </div>
      <div className={styles.figure}>
        <ProjectArt project={project} step={step} />
      </div>
    </div>
  );
}

function Cover({ project, story }: { project: Project; story: Presentation }) {
  return (
    <div className={styles.layout}>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>{story.topic}</p>
        <h3 data-long={story.name.length > 8 || /[가-힣]/.test(story.name)}>
          {project.id === "korea-slope" ? <>한국급경사지<wbr />안전협회</> : story.name}
        </h3>
        <p className={styles.explanation}>{story.headline}</p>
        <p className={styles.role}>{project.role}</p>
      </div>
      <div className={styles.figure}>
        <ProjectArt project={project} />
      </div>
    </div>
  );
}

function Troubleshooting({ item, project, number }: { item: ProjectCase; project: Project; number: number }) {
  return (
    <div className={styles.case}>
      <div className={styles.caseText}>
        <span className={styles.eyebrow}>트러블슈팅　0{number}</span>
        <h3>{item.title}</h3>
        <dl>
          <div><dt>문제</dt><dd>{item.problem}</dd></div>
          <div><dt>해결</dt><dd>{item.change}</dd></div>
          <div><dt>결과</dt><dd>{item.result}</dd></div>
        </dl>
      </div>
      <div className={styles.caseArt}>
        {item.visual === "screen" ? (
          <ProjectArt project={project} />
        ) : item.visual === "storage" ? (
          <div className={styles.comparison}>
            <div>NCP　월 약 100만 원<i /></div>
            <div>R2　월 약 40만 원<i style={{ width: "40%" }} /></div>
          </div>
        ) : (
          <div className={styles.beforeAfter}>
            <span>{item.before}</span>
            <FiArrowRight aria-hidden />
            <strong>{item.after}</strong>
          </div>
        )}
      </div>
    </div>
  );
}

function Notes({ project }: { project: Project }) {
  return (
    <article className={styles.notes} aria-label="작업 기록" tabIndex={0}>
      <div>
        <span className="text-sm text-zinc-400">{project.organization}　{project.period}</span>
        <h3 className="mt-4 text-2xl font-bold tracking-tight">{project.title}</h3>
        <p className="mt-3 leading-relaxed text-zinc-200">{project.description}</p>
        <p className="mt-4 text-sm leading-6 text-zinc-400">{project.stack.join(" · ")}</p>
        {project.links && (
          <nav aria-label="프로젝트 링크" className="mt-5 flex flex-wrap gap-5 text-sm">
            {project.links.map(({ label, href }) => (
              <a key={href} href={href} target="_blank" rel="noreferrer" className="text-blue-400 hover:underline">
                {label} ↗
              </a>
            ))}
          </nav>
        )}
        {project.metrics && (
          <dl className="mt-7 flex flex-wrap gap-x-10 gap-y-4 border-y border-zinc-800 py-5">
            {project.metrics.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-xs text-zinc-400">{label}</dt>
                <dd className="mt-1 text-lg font-bold">{value}</dd>
              </div>
            ))}
          </dl>
        )}
        <ul className="mt-7 list-disc space-y-4 pl-4 text-[15px] leading-7 text-zinc-200 marker:text-blue-400">
          {project.bullets.map((bullet) => <li key={bullet} className="pl-1">{bullet}</li>)}
        </ul>
        {project.screenshots?.map((shot) => (
          <figure key={shot.src} className="mt-8">
            <a href={shot.src} target="_blank" rel="noreferrer" aria-label={`${shot.caption} 원본 보기`}>
              <Image src={shot.src} alt={shot.caption} width={shot.width} height={shot.height}
                sizes="(max-width: 768px) 90vw, 688px" className="h-auto w-full rounded-md border border-zinc-800" />
            </a>
            <figcaption className="mt-2 text-xs text-zinc-400">{shot.caption}</figcaption>
          </figure>
        ))}
      </div>
    </article>
  );
}

export default function ProjectModal({ project, onClose, initialCase }: ProjectModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const reduce = useReducedMotion();
  const wheel = useRef({ delta: 0, last: 0, lock: 0 });
  const cases = troubleshooting[project.id];
  const [slide, setSlide] = useState(() => {
    const start = initialCase ? cases.findIndex(item => item.id === initialCase) : -1;
    return start < 0 ? 0 : start + 2;
  });
  const [notes, setNotes] = useState(false);
  const [backwards, setBackwards] = useState(false);
  const story = presentations[project.id];
  const labels = [story.topic, story.process, ...cases.map(item => item.title), story.result];
  const last = labels.length - 1;

  useEffect(() => {
    const dialog = ref.current!;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    dialog.focus({ preventScroll: true });
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
    };
  }, []);

  function select(index: number) {
    if (index < 0 || index > last || slide === index) return;
    // Keep arrow navigation inside the dialog when a focused control leaves with its slide.
    ref.current?.focus({ preventScroll: true });
    setBackwards(index < slide);
    setSlide(index);
  }

  return (
    <dialog
      ref={ref}
      aria-label={project.title}
      style={{ "--tint": story.color } as CSSProperties}
      className={styles.deck}
      data-notes={notes}
      onCancel={e => { e.preventDefault(); if (notes) setNotes(false); else onClose(); }}
      onKeyDown={e => {
        if (notes || e.altKey || e.ctrlKey || e.metaKey) return;
        switch (e.key) {
          case "ArrowRight": case "ArrowDown": case "PageDown": select(slide + 1); break;
          case "ArrowLeft": case "ArrowUp": case "PageUp": select(slide - 1); break;
          case " ":
            if (e.target !== e.currentTarget) return;
            select(slide + 1);
            break;
          case "Home": select(0); break;
          case "End": select(last); break;
          default: return;
        }
        e.preventDefault();
      }}
      onWheel={e => {
        if (notes || e.ctrlKey) return;
        const gesture = wheel.current;
        if (e.timeStamp - gesture.last > 160) gesture.delta = 0;
        gesture.last = e.timeStamp;
        if (e.timeStamp < gesture.lock) return;
        gesture.delta += (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * (e.deltaMode ? 20 : 1);
        if (Math.abs(gesture.delta) < 48) return;
        select(slide + Math.sign(gesture.delta));
        gesture.lock = e.timeStamp + 760;
        gesture.delta = 0;
      }}
    >
      <div className={styles.aurora} aria-hidden />
      <header className={styles.toolbar}>
        <div><span>{project.organization}</span> {story.name}
          <small>{project.period}</small>
        </div>
        <button className={styles.detailButton} onClick={() => setNotes(!notes)} aria-expanded={notes}>
          <FiFileText aria-hidden />{notes ? "발표로 돌아가기" : "작업 기록"}
        </button>
        <button className={styles.close} onClick={onClose} aria-label="닫기"><FiX size={24} /></button>
      </header>
      {notes ? <Notes project={project} /> : (
        <>
          <div className={styles.screen} data-backwards={backwards} key={slide}
            onPointerDown={e => {
              if (!e.isPrimary || e.button !== 0 || (e.target as Element).closest('button,a,[role="slider"]')) return;
              e.currentTarget.setPointerCapture(e.pointerId);
              drag.current = { x: e.clientX, y: e.clientY };
            }}
            onPointerMove={e => {
              if (reduce || !drag.current || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
              const offset = e.clientX - drag.current.x;
              e.currentTarget.style.translate = offset * .5 + "px";
              e.currentTarget.style.rotate = offset * .011 + "deg";
            }}
            onPointerUp={e => {
              if (!drag.current || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
              const dx = drag.current.x - e.clientX;
              const dy = drag.current.y - e.clientY;
              if (Math.max(Math.abs(dx), Math.abs(dy)) > 48) select(slide + Math.sign(Math.abs(dx) > Math.abs(dy) ? dx : dy));
            }}
            onLostPointerCapture={e => {
              drag.current = null;
              e.currentTarget.style.translate = "";
              e.currentTarget.style.rotate = "";
            }}>
            {slide === 0 ? <Cover project={project} story={story} /> :
              slide === 1 ? <Walkthrough project={project} story={story} /> :
              slide === last ? <Result project={project} story={story} /> :
              <Troubleshooting project={project} item={cases[slide - 2]} number={slide - 1} />}
          </div>
          <footer className={styles.transport}>
            <span aria-live="polite">0{slide + 1} <small>/ 0{labels.length}</small>
              <span className="sr-only">{labels[slide]}</span>
            </span>
            <nav className={styles.timeline} aria-label="슬라이드 선택">
              {labels.map((label, i) => (
                <button key={label} aria-label={label} title={label} onClick={() => select(i)}
                  aria-current={i === slide ? "step" : undefined} data-reached={i <= slide} />
              ))}
            </nav>
            <button className={styles.circle} aria-label="이전 장" disabled={slide === 0} onClick={() => select(slide - 1)}>
              <FiArrowLeft />
            </button>
            <button className={styles.circle} aria-label={slide === last ? "처음부터 보기" : "다음 장"}
              onClick={() => select(slide === last ? 0 : slide + 1)}>
              {slide === last ? <FiRotateCcw /> : <FiArrowRight />}
            </button>
          </footer>
        </>
      )}
    </dialog>
  );
}
