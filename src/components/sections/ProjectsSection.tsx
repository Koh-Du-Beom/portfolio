"use client";

import { type CSSProperties, useState } from "react";
import { FiArrowUpRight, FiGrid, FiList } from "react-icons/fi";
import { projects } from "@/data/projects";
import { presentations } from "@/data/presentations";
import ProjectLogo from "@/components/home/ProjectLogo";
import { openProject } from "@/components/ui/ProjectViewer";
import ProjectArt from "@/components/ui/ProjectArt";
import styles from "./ProjectsSection.module.css";

function tint(id: string) {
  return { "--tint": presentations[id].color } as CSSProperties;
}

export default function ProjectsSection() {
  const [list, setList] = useState(false);
  const [active, setActive] = useState(0);
  const selected = projects[active];

  return (
    <section className={styles.index} aria-labelledby="projects-heading">
      <div className={styles.heading}>
        <h1 id="projects-heading">Projects</h1>
        <div role="group" aria-label="프로젝트 보기 방식" className={styles.switcher}>
          <button aria-pressed={!list} onClick={() => setList(false)}><FiGrid aria-hidden />카드</button>
          <button aria-pressed={list} onClick={() => setList(true)}><FiList aria-hidden />목록</button>
        </div>
      </div>
      <div className={list ? styles.list : styles.grid}>
        <ul>
          {projects.map((project, i) => (
            <li key={project.id} style={tint(project.id)}>
              <button className={styles.entry} aria-haspopup="dialog"
                aria-describedby={list && active === i ? "project-preview" : undefined}
                data-active={list && active === i}
                onMouseEnter={() => { if (list) setActive(i); }}
                onFocus={() => { if (list) setActive(i); }}
                onClick={() => openProject(project.id)}>
                <span className={styles.identity}>
                  <ProjectLogo id={project.id} />
                  <span>
                    <strong>{project.title}</strong>
                    <small>{project.organization}<span>{project.period}</span></small>
                    {!list && <span className={styles.role}>{project.role}</span>}
                  </span>
                  <FiArrowUpRight aria-hidden />
                </span>
                {!list && <ProjectArt project={project} />}
              </button>
            </li>
          ))}
        </ul>
        {list && (
          <button className={styles.preview} style={tint(selected.id)}
            aria-label={selected.title + " 프로젝트 보기"} aria-haspopup="dialog" onClick={() => openProject(selected.id)}>
            <span key={selected.id} className={styles.visual}>
              <ProjectArt project={selected} />
              <span id="project-preview" className={styles.caption}>
                <strong>{selected.role}</strong>
                {selected.description}
              </span>
            </span>
          </button>
        )}
      </div>
    </section>
  );
}
