"use client";

import Link from "next/link";
import { type CSSProperties, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { motion, useReducedMotion } from "framer-motion";
import { presentations } from "@/data/presentations";
import { categoryIcons, skillIcons } from "@/data/skill-icons";
import type { Example } from "@/data/skills";
import ProjectLogo from "@/components/home/ProjectLogo";
import { openProject } from "@/components/ui/ProjectViewer";
import styles from "./Explorer.module.css";

export interface Entry {
  name: string;
  shortName?: string;
  title: string;
  text: string;
  tools?: string[];
  examples: Example[];
  link?: { name: string; icon: string; title: string; href: string };
}

export default function Explorer({ heading, entries }: { heading: string; entries: Entry[] }) {
  const [active, setActive] = useState(0);
  const color = presentations[entries[active].examples[0].project].color;
  const reduced = useReducedMotion();
  return (
    <section className={styles.explorer} style={{ "--color": color } as CSSProperties}>
      <div>
        <h1>{heading}</h1>
        <nav className={styles.options} aria-label={heading + " 선택"}>
          {entries.map(({ name, shortName }, index) => (
            <button key={name} aria-pressed={active === index} aria-controls={`selection-${index}`}
              onClick={() => setActive(index)}
              onKeyDown={e => {
                if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
                e.preventDefault();
                const nav = e.currentTarget.parentElement!;
                const columns = getComputedStyle(nav).gridTemplateColumns.split(" ").length;
                const step = columns < entries.length && ["ArrowUp", "ArrowDown"].includes(e.key) ? columns : 1;
                const next = (index + (["ArrowUp", "ArrowLeft"].includes(e.key) ? -step : step) + entries.length) % entries.length;
                setActive(next);
                nav.querySelectorAll("button")[next].focus();
              }}>
              {categoryIcons[name]}
              {shortName ? (
                <>
                  <span className={styles.fullName}>{name}</span>
                  <span className={styles.shortName}>{shortName}</span>
                </>
              ) : name}
              {active === index && <motion.i aria-hidden layoutId={reduced ? undefined : "current-section"} transition={{ duration: .28 }} />}
            </button>
          ))}
        </nav>
      </div>
      <motion.div className={styles.selection} aria-live="polite"
        onPanEnd={(event, { offset: { x, y } }) => {
          if (event.pointerType !== "touch" || Math.abs(x) < 50 || Math.abs(x) < Math.abs(y) * 1.5) return;
          setActive(current => (current - Math.sign(x) + entries.length) % entries.length);
        }}>
        {entries.map((entry, index) => (
          <section key={entry.name} id={`selection-${index}`} className={styles.details} data-active={active === index}>
            <span>{entry.name}</span>
            <h2>{entry.title}</h2>
            <p>{entry.text}</p>
            {entry.tools && (
              <ul className={styles.tools}>
                {entry.tools.map((name, i) => (
                  <li key={name} style={{ animationDelay: i * 35 + "ms" }}>{skillIcons[name]}{name}</li>
                ))}
              </ul>
            )}
            <div className={styles.examples}>
              {entry.examples.map(({ title, project, caseId }, i) => (
                <button key={title} onClick={() => openProject(project, caseId)} aria-haspopup="dialog"
                  style={{ animationDelay: 80 + i * 55 + "ms" }}>
                  <ProjectLogo id={project} />
                  <small>{presentations[project].name}</small>
                  <strong>{title}</strong><FiArrowUpRight aria-hidden />
                </button>
              ))}
              {entry.link && (
                <Link href={entry.link.href}
                  style={{ animationDelay: 80 + entry.examples.length * 55 + "ms" }}>
                  <span data-logo={entry.link.icon} aria-hidden>{skillIcons[entry.link.icon]}</span>
                  <small>{entry.link.name}</small>
                  <strong>{entry.link.title}</strong><FiArrowUpRight aria-hidden />
                </Link>
              )}
            </div>
          </section>
        ))}
      </motion.div>
    </section>
  );
}
