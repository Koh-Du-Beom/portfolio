"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FiArrowDown, FiArrowRight, FiArrowUpRight, FiCheck, FiChevronLeft, FiChevronRight, FiGrid, FiPause, FiPlay } from "react-icons/fi";
import { projects } from "@/data/projects";
import PointCloudHero, { type SceneStatus, type StageState } from "@/components/canvas/PointCloudHero";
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
  const [focus, setFocus] = useState<StageState["focus"]>();
  const [preview, setPreview] = useState<number>();
  const [status, setStatus] = useState<SceneStatus>("loading");
  const [visited, setVisited] = useState<number[]>([]);
  const landing = focus?.landing;
  const last = visited.at(-1);
  const next = last === undefined ? undefined : pins.map((_, i) => wrap(last + i + 1)).find(i => !visited.includes(i));

  function navigate(index: number) {
    const next = wrap(index);
    setFocus({ index: next });
    setPaused(true);
    setCurrent(next);
    setPreview(next);
  }

  function arrive(index: number) {
    setFocus(undefined);
    if (window.history.state?.source === "planet") {
      setVisited(previous => [...previous.filter(i => i !== index), index]);
    }
  }

  function visit(index: number) {
    if (landing) return;
    setPaused(true);
    setPreview(undefined);
    openProject(pins[index].id, undefined, "planet");
    if (status === "ready") setFocus({ index, landing: true });
    else {
      setCurrent(index);
      arrive(index);
    }
  }

  const suggestion = last !== undefined && (next !== undefined ? (
    <button className={styles.suggestion} type="button" aria-haspopup="dialog" onClick={() => visit(next)}>
      <ProjectLogo id={pins[next].id} />
      <span><small>다음 프로젝트</small><strong>{pins[next].title}</strong></span>
      <FiArrowRight aria-hidden />
    </button>
  ) : (
    <Link className={styles.suggestion} href="/projects">
      <FiGrid aria-hidden />
      <span><small>모두 둘러봤어요</small><strong>전체 프로젝트 보기</strong></span>
      <FiArrowRight aria-hidden />
    </Link>
  ));

  useEffect(() => {
    if (status !== "ready") return;
    function key(e: KeyboardEvent) {
      if (e.altKey || e.metaKey || e.ctrlKey || document.querySelector("dialog[open]")) return;
      if (landing) {
        if (e.key === "Escape" && window.history.state?.source === "planet") window.history.back();
        return;
      }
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
  }, [current, status, landing]);

  return (
    <div className={styles.root} data-scene={status}
      onPointerDown={e => {
        if (!(e.target as Element).closest("[data-pin]")) setPreview(undefined);
      }}>
      <div className={styles.loading}><LoadingScreen /></div>
      <HeroSection />
      <main>
        <section className={styles.home} id="home" aria-label="프로젝트 둘러보기" data-landing={landing}>
          <div className={styles.intro}>
            <h1>고두범 <span lang="en">Software Engineer</span></h1>
            <p className={styles.headline} lang="en">Welcome to <span>DUBEOM’s Planet</span></p>
            <p className={styles.summary}>
              제가 만든 프로젝트들이 여기 모여 살아요.<br />
              {status === "fallback" ? "끌리는 프로젝트에 착륙해 보세요." : "쓱 돌려보고, 끌리는 곳에 착륙해 보세요."}
            </p>
            {suggestion}
          </div>
          <PointCloudHero focus={focus} onSelect={setCurrent} paused={paused} onLand={arrive}
            onStatus={value => {
              setStatus(value);
              if (value === "fallback" && focus?.landing) arrive(focus.index);
            }}
            onPause={() => { setPaused(true); setPreview(undefined); }}>
            {pins.map((pin, i) => {
              const { organization, description } = pinProjects[i];
              return (
                <button key={pin.id} data-pin={pin.id} data-preview={preview === i}
                  aria-current={status === "ready" && current === i ? "location" : undefined} aria-haspopup="dialog"
                  aria-label={organization + " " + pin.title + " 프로젝트 보기" + (visited.includes(i) ? " (열람함)" : "")}
                  aria-describedby={"summary-" + pin.id} className={styles.pin}
                  onPointerEnter={e => { if (e.pointerType === "mouse") setPreview(undefined); }}
                  onFocus={e => { if (e.target.matches(":focus-visible")) setPreview(undefined); }}
                  onClick={() => visit(i)}>
                  <ProjectLogo id={pin.id} />
                  {visited.includes(i) && <FiCheck className={styles.visited} aria-hidden />}
                  <span className={styles.label}>
                    <small>{organization}</small>
                    <strong>{pin.title} <FiArrowUpRight aria-hidden /></strong>
                    <span id={"summary-" + pin.id}>{description}</span>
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
      <ProjectViewer landing={landing}>{suggestion}</ProjectViewer>
    </div>
  );
}
