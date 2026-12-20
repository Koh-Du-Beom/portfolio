"use client";

import { type CSSProperties, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { projects } from "@/data/projects";
import { presentations } from "@/data/presentations";
import { openProject } from "@/components/ui/ProjectViewer";
import ProjectArt from "@/components/ui/ProjectArt";
import styles from "./ProjectsSection.module.css";

export default function ProjectsSection() {
  const [active, setActive] = useState(0);
  const selected = projects[active];
  const story = presentations[selected.id];
  return (
    <section className={styles.index} aria-labelledby="projects-heading">
      <h1 id="projects-heading">Projects</h1>
      <div className={styles.catalog}>
        <ul>
          {projects.map((project, i) => {
            const entry = presentations[project.id];
            return (
              <li key={project.id}>
                <button data-active={active === i} aria-describedby={active === i ? "project-preview" : undefined}
                  onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
                  onClick={() => openProject(project.id)} aria-haspopup="dialog">
                  <strong><small>{project.organization}</small>{entry.topic}</strong>
                  <FiArrowUpRight aria-hidden />
                </button>
              </li>
            );
          })}
        </ul>
        <div className={styles.preview} style={{ "--tint": story.color } as CSSProperties}>
          <div key={selected.id} className={styles.visual}>
            <ProjectArt project={selected} />
          </div>
          <button onClick={() => openProject(selected.id)} aria-haspopup="dialog"
            aria-label={selected.title + " 프로젝트 보기"} aria-describedby="project-preview">
            <span id="project-preview"><small>{selected.role}</small>{selected.summary}</span>
            <FiArrowUpRight aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
}
