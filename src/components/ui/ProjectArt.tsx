import Image from "next/image";
import { useId } from "react";
import { FiMic } from "react-icons/fi";
import type { Project } from "@/data/projects";
import styles from "./ProjectArt.module.css";

function Shield() {
  const id = useId();
  const path = "M0 -96Q41 -69 83 -65V-10Q83 63 0 102Q-83 63 -83 -10V-65Q-41 -69 0 -96Z";
  return (
    <svg viewBox="0 0 600 300" className={styles.symbol}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2=".82" y2="1">
          <stop stopColor="#bafffa" stopOpacity=".81" />
          <stop offset=".43" stopColor="#38d8cc" stopOpacity=".38" />
          <stop offset="1" stopColor="#005981" stopOpacity=".24" />
        </linearGradient>
      </defs>
      <g transform="translate(300 150)" fill="none" stroke="currentColor">
        {[108, 130, 180, 256].map((r, i) => (
          <ellipse key={r} rx={r} ry={r * .41} transform="rotate(-18)" opacity={.62 - i * .12}
            strokeDasharray={i % 2 ? "2 6" : undefined} className={styles.orbit} />
        ))}
        <path d={path} transform="translate(-10 6)" strokeOpacity=".65" fill="#053544" />
        <path d={path} strokeWidth="2" fill={"url(#" + id + ")"} />
        <path d={path} transform="scale(.88)" stroke="white" opacity=".35" />
        <path d="M-30 0l20 20 42 -45" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" stroke="white" />
      </g>
    </svg>
  );
}

function AudioWave() {
  return (
    <svg viewBox="0 0 600 300" className={styles.symbol}>
      {Array.from({ length: 67 }, (_, i) => {
        const h = Math.round(8 + 160 * Math.sin(.35 * i) ** 2 * Math.sin(.16 * i) ** 2);
        return <rect key={i} x={i * 9} y={150 - h / 2} width="4" height={h} rx="2"
          fill="currentColor" className={styles.bar} style={{ animationDelay: -i * .13 + "s" }} />;
      })}
      <circle cx="300" cy="150" r="82" fill="#0a213d" stroke="currentColor" strokeOpacity=".35" />
      <circle cx="300" cy="150" r="68" fill="#185890" stroke="currentColor" />
      <FiMic x="266" y="116" size="68" strokeWidth="1.4" color="white" />
    </svg>
  );
}

export type ProjectMedia = Pick<Project, "id" | "screenshots">;

export default function ProjectArt({ project }: { project: ProjectMedia }) {
  return (
    <span className={styles.art} data-project={project.id} aria-hidden>
      {project.id === "onprem" && <Shield />}
      {project.id === "capstone-4k-video" && <AudioWave />}
      {project.screenshots?.slice(0, project.id === "skala" ? 1 : 2).map(({ src, width, height }) => (
        <Image key={src} src={src} alt="" width={width} height={height} draggable={false}
          loading={project.id === "dpre-front" ? "eager" : "lazy"}
          sizes="(max-width: 700px) 82vw, (max-width: 1500px) 40vw, 600px" />
      ))}
    </span>
  );
}
