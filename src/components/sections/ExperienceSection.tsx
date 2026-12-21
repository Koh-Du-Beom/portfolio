"use client";

import { type CSSProperties, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import { experiences } from "@/data/career";
import ProjectLogo from "@/components/home/ProjectLogo";
import { openProject } from "@/components/ui/ProjectViewer";
import styles from "./ExperienceSection.module.css";

function CareerEntry({ entry, active }: { entry: typeof experiences[number]; active: boolean }) {
  const item = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: item, offset: ["start end", "end start"] });
  const rotateX = useTransform(scrollYProgress, [0, .43, .58, 1], [-32, 0, 0, 32]);
  const scale = useTransform(scrollYProgress, [0, .43, .58, 1], [.78, 1, 1, .8]);

  return (
    <article ref={item} className={styles.item} data-active={active}
      style={{ "--tint": entry.tint } as CSSProperties}>
      <motion.div className={styles.panel} style={{ rotateX, scale }}>
        <div className={styles.cover}>
          <div className={styles.heading}>
            <div>
              <span>{entry.period}</span>
              <h3>{entry.name}</h3>
              <p>{entry.role}</p>
            </div>
            <Image src={"/logos/" + entry.logo} width={128} height={64} alt="" unoptimized />
          </div>
          <ol className={styles.activities}>
            {entry.activities.map(({ icon: Icon, label, detail }) => (
              <li key={label}>
                <div><Icon aria-hidden /></div>
                <strong>{label}</strong>
                <small>{detail}</small>
              </li>
            ))}
          </ol>
        </div>
        <ul className={styles.bullets}>
          {entry.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}
        </ul>
        {entry.work.length > 0 && (
          <div className={styles.links}>
            {entry.work.map(({ id, name }) => (
              <button key={id} onClick={() => openProject(id)} aria-haspopup="dialog">
                <ProjectLogo id={id} />{name}<FiArrowUpRight aria-hidden />
              </button>
            ))}
          </div>
        )}
      </motion.div>
    </article>
  );
}
export default function ExperienceSection({ embedded = false }: { embedded?: boolean }) {
  const list = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start center", "end center"] });
  useMotionValueEvent(scrollYProgress, "change", value => {
    setActive(Math.min(experiences.length - 1, Math.floor(value * experiences.length)));
  });
  const Heading = embedded ? "h2" : "h1";

  return (
    <section id="career" className={styles.career} data-embedded={embedded} aria-labelledby="career-heading">
      <div className={styles.timeline}>
        <Heading id="career-heading">Career</Heading>
        <nav aria-label="경력 타임라인">
          {experiences.map((entry, index) => (
            <button key={entry.period} aria-current={active === index ? "step" : undefined}
              onClick={() => list.current?.children[index].scrollIntoView({ block: "center" })}>
              <span>{entry.period}</span>
              {entry.name}
            </button>
          ))}
        </nav>
      </div>
      <div ref={list} className={styles.entries}>
        {experiences.map((entry, index) => (
          <CareerEntry key={entry.period} entry={entry} active={active === index} />
        ))}
      </div>
    </section>
  );
}
