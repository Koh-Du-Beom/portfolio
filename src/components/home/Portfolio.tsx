"use client";

import { useEffect, useRef, useState } from "react";
import { FiArrowDown, FiArrowUpRight, FiChevronLeft, FiChevronRight, FiPause, FiPlay } from "react-icons/fi";
import { projects } from "@/data/projects";
import PointCloudHero, { type SceneStatus } from "@/components/canvas/PointCloudHero";
import HeroSection from "@/components/sections/HeroSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import LoadingScreen from "@/components/ui/LoadingScreen";
import ProjectViewer, { openProject } from "@/components/ui/ProjectViewer";
import ProjectLogo from "./ProjectLogo";
import { pins, wrap } from "./atlas";
import styles from "./Portfolio.module.css";

const pinProjects = pins.map(pin => projects.find(p => p.id === pin.id)!);

export default function Portfolio() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [focus, setFocus] = useState<{ index: number }>();
  const [preview, setPreview] = useState<number>();
  const [status, setStatus] = useState<SceneStatus>("loading");
  const touch = useRef(false);

  function navigate(index: number) {
    const next = wrap(index);
    setFocus({ index: next });
    setPaused(true);
    setCurrent(next);
    setPreview(next);
  }

  useEffect(() => {
    if (status !== "ready") return;
    function key(e: KeyboardEvent) {
      if (e.altKey || e.metaKey || e.ctrlKey || document.querySelector("dialog[open]")) return;
      if (window.scrollY > window.innerHeight / 2) return;
      if (e.key === "Escape") setPreview(undefined);
      const next = e.key === "ArrowRight";
      const prev = e.key === "ArrowLeft";
      if (!next && !prev) return;
      e.preventDefault();
      navigate(current + (next ? 1 : -1));
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [current, status]);

  return (
    <div className={styles.root} data-scene={status}
      onPointerDown={e => {
        touch.current = e.pointerType === "touch";
        if (!(e.target as Element).closest("[data-pin]")) setPreview(undefined);
      }}>
      <div className={styles.loading}><LoadingScreen /></div>
      <HeroSection />
      <main>
        <section className={styles.home} id="home" aria-label="프로젝트 둘러보기">
          <div className={styles.intro}>
            <h1>고두범 <span lang="en">Software Engineer</span></h1>
            <p className={styles.headline}>누가 어떻게 쓸지부터 <span>생각하며 개발합니다.</span></p>
            <p className={styles.summary}>설계를 설명할 때는 사용자가 겪는 상황부터 이야기합니다. 동료들과 나눈 아이디어는 빠르게 구현해 함께 써보고 다듬습니다.</p>
          </div>
          <PointCloudHero focus={focus} onSelect={setCurrent} paused={paused} onStatus={setStatus}
            onPause={() => { setPaused(true); setPreview(undefined); }}>
            {pins.map((pin, i) => {
              const { organization, summary } = pinProjects[i];
              return (
                <button key={pin.id} data-pin={pin.id} data-preview={preview === i}
                  aria-current={status === "ready" && current === i ? "location" : undefined} aria-haspopup="dialog"
                  aria-label={organization + " " + pin.title + " 프로젝트 보기"}
                  aria-describedby={"summary-" + pin.id} className={styles.pin}
                  onPointerEnter={e => { if (e.pointerType === "mouse") setPreview(undefined); }}
                  onFocus={e => { if (e.target.matches(":focus-visible")) setPreview(undefined); }}
                  onClick={e => {
                    if (status === "ready" && touch.current && e.detail && preview !== i) {
                      setPaused(true);
                      setPreview(i);
                      return;
                    }
                    setPreview(undefined);
                    openProject(pin.id);
                  }}>
                  <ProjectLogo id={pin.id} />
                  <span className={styles.label}>
                    <small>{organization}</small>
                    <strong>{pin.title} <FiArrowUpRight aria-hidden /></strong>
                    <span id={"summary-" + pin.id}>{summary}</span>
                  </span>
                </button>
              );
            })}
          </PointCloudHero>
          {status === "ready" && (
            <div className={styles.controls}>
              <button aria-label="이전 프로젝트" onClick={() => navigate(current - 1)}><FiChevronLeft /></button>
              <button className={styles.play} aria-label={paused ? "자동 회전 시작" : "자동 회전 정지"}
                onClick={() => { setPreview(undefined); setPaused(!paused); }}>
                {paused ? <FiPlay /> : <FiPause />}
              </button>
              <button aria-label="다음 프로젝트" onClick={() => navigate(current + 1)}><FiChevronRight /></button>
              <span>드래그로 회전</span>
            </div>
          )}
          <a href="#career" className={styles.scroll}><FiArrowDown aria-hidden />경력 보기</a>
        </section>
        <ExperienceSection embedded />
      </main>
      <ProjectViewer />
    </div>
  );
}
