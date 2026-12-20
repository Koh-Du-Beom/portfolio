"use client";

import { type CSSProperties, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { motion, useReducedMotion } from "framer-motion";
import { presentations } from "@/data/presentations";
import { skillIcons } from "@/data/skill-icons";
import type { Example } from "@/data/skills";
import { openProject } from "@/components/ui/ProjectViewer";
import styles from "./Explorer.module.css";

export interface Entry {
  name: string;
  title: string;
  text: string;
  tools?: string[];
  examples: Example[];
}

export default function Explorer({ heading, entries }: { heading: string; entries: Entry[] }) {
  const [active, setActive] = useState(0);
  const entry = entries[active];
  const color = presentations[entry.examples[0].project].color;
  const reduced = useReducedMotion();
  return (
    <section className={styles.explorer} style={{ "--color": color } as CSSProperties}>
      <div>
        <h1>{heading}</h1>
        <nav className={styles.options} aria-label={heading + " 선택"}>
          {entries.map(({ name }, index) => (
            <button key={name} aria-pressed={active === index} aria-controls="selection"
              onClick={() => setActive(index)}
              onKeyDown={e => {
                if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
                e.preventDefault();
                const next = (index + (["ArrowUp", "ArrowLeft"].includes(e.key) ? -1 : 1) + entries.length) % entries.length;
                setActive(next);
                e.currentTarget.parentElement?.querySelectorAll("button")[next].focus();
              }}>
              {name}
              {active === index && <motion.i layoutId="current-section" transition={{ duration: reduced ? 0 : .31 }} />}
            </button>
          ))}
        </nav>
      </div>
      <div id="selection" className={styles.selection} aria-live="polite">
        <div key={entry.name} className={styles.details}>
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
            {entry.examples.map(({ title, project, caseId }) => (
              <button key={title} onClick={() => openProject(project, caseId)} aria-haspopup="dialog">
                <span>{caseId ? presentations[project].name : presentations[project].topic}</span>
                <strong>{title}</strong><FiArrowUpRight aria-hidden />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
