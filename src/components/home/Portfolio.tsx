"use client";

import { useEffect, useState } from "react";
import { FiArrowUpRight, FiPause, FiPlay } from "react-icons/fi";
import { projects } from "@/data/projects";
import { presentations } from "@/data/presentations";
import PointCloudHero from "@/components/canvas/PointCloudHero";
import HeroSection from "@/components/sections/HeroSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ProjectViewer, { openProject } from "@/components/ui/ProjectViewer";
import { wrap } from "./atlas";
import styles from "./Portfolio.module.css";

const groups = [
  { name: "디프리", index: 0 },
  { name: "SK AI Leader Academy", index: projects.findIndex(p => p.id === "news-insight-agent") },
  { name: "산학 캡스톤", index: projects.findIndex(p => p.id === "capstone") },
];

export default function Portfolio() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [focus, setFocus] = useState<{ index: number }>();

  function navigate(index: number) {
    const next = wrap(index);
    setFocus({ index: next });
    setPaused(true);
    setCurrent(next);
  }

  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.altKey || e.metaKey || e.ctrlKey || document.querySelector("dialog[open]")) return;
      if (window.scrollY > window.innerHeight / 2) return;
      const next = e.key === "ArrowRight";
      const prev = e.key === "ArrowLeft";
      if (!next && !prev) return;
      e.preventDefault();
      navigate(current + (next ? 1 : -1));
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [current]);

  const group = groups.findLast(g => g.index <= current);

  return (
    <div className={styles.root}>
      <HeroSection />
      <main>
        <section className={styles.home} id="home" aria-label="프로젝트 둘러보기">
          <div className={styles.intro}>
            <h1>Software <br />Engineer</h1>
            <p>디프리에서 3D 현장 조사 도구를 만들었습니다. SKALA에서는 기업 뉴스를 분석하는 AI 서비스의 화면과 API를 개발했습니다.</p>
            <nav className={styles.affiliations} aria-label="소속별 프로젝트">
              {groups.map(g => (
                <button key={g.name} onClick={() => navigate(g.index)} aria-pressed={group === g}>{g.name}</button>
              ))}
            </nav>
            <div className={styles.controls}>
              <button aria-label={paused ? "자동 회전 시작" : "자동 회전 정지"} onClick={() => setPaused(!paused)}>
                {paused ? <FiPlay /> : <FiPause />}
              </button>
              드래그로 회전 · 스크롤로 경력 보기
            </div>
          </div>
          <PointCloudHero focus={focus} onSelect={setCurrent} paused={paused} onPause={() => setPaused(true)}>
            {projects.map((p, i) => (
              <button key={p.id} data-pin={p.id} aria-current={current === i ? "location" : undefined}
                aria-label={p.organization + " " + p.title + " 프로젝트 보기"} aria-haspopup="dialog"
                className={styles.pin} onClick={() => { navigate(i); openProject(p.id); }}>
                <span className={styles.label}>
                  <small>{p.organization}{p.id === "dpre-front" && " · dpre.kr"}</small>
                  <strong>{presentations[p.id].topic} <FiArrowUpRight aria-hidden /></strong>
                  <span>{p.role}</span>
                </span>
              </button>
            ))}
          </PointCloudHero>
        </section>
        <ExperienceSection embedded />
      </main>
      <ProjectViewer />
    </div>
  );
}
