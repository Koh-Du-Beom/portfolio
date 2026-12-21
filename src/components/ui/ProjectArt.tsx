import Image from "next/image";
import { useId, useMemo, useState } from "react";
import { FiMic } from "react-icons/fi";
import type { Project } from "@/data/projects";
import { elevation } from "@/components/home/terrain";
import styles from "./ProjectArt.module.css";

function coordinate(x: number, z: number) {
  return [Math.round(340 + x * 288 - 86 * (z - .5)), Math.round(241 + z * 179 - elevation(x, z) * 270)];
}

const depths = [.57, .48, .72];
const starts = [-.66, .14, .71];

export function Measurement() {
  const clip = useId();
  const profiles = useMemo(() => Array.from({ length: 55 }, (_, row) => (
    Array.from({ length: 145 }, (_, i) => coordinate(i / 72 - 1, row / 54).join(",")).join(" ")
  )), []);
  const [positions, setPositions] = useState(starts);
  const pins = positions.map((x, i) => coordinate(x, depths[i]));
  function relocate(index: number, x: number) {
    setPositions(points => points.map((p, i) => i === index ? Math.max(-.94, Math.min(.94, x)) : p));
  }
  // Illustrative terrain. One coordinate unit represents 50 metres on each axis.
  const length = pins.slice(1).reduce((sum, _, i) => {
    const x = positions[i], z = depths[i], x2 = positions[i + 1], z2 = depths[i + 1];
    return sum + Math.hypot(x - x2, z - z2, elevation(x, z) - elevation(x2, z2)) * 50;
  }, 0);
  return (
    <svg viewBox="0 0 680 480" className={styles.measurement} aria-label="연속 거리 측정 예시">
      <defs>
        <clipPath id={clip}>
          <rect width="680" height="480" className={styles.scan} />
        </clipPath>
      </defs>
      <g strokeWidth="1.6" stroke="currentColor" fill="#091835">
        {profiles.map((points, i) => (
          <polyline key={i} points={points} strokeOpacity={(.16 + .7 * Math.sin(Math.PI * i / 54)).toFixed(3)} />
        ))}
      </g>
      <g stroke="white" strokeWidth="2.4" strokeDasharray="1 5" strokeLinecap="round" fill="none"
        clipPath={"url(#" + clip + ")"}>
        {profiles.map((points, i) => <polyline key={i} points={points} />)}
      </g>
      <polyline className={styles.path} points={pins.join(" ")}
        fill="none" pathLength={1} stroke="white" strokeWidth="3" />
      {pins.map(([x, y], i) => (
        <g key={i} transform={"translate(" + x + " " + y + ")"}>
          <circle r="10" stroke="white" strokeWidth="3" fill="#1267ff" />
          <circle r="17" className={styles.ping} fill="none" stroke="white" />
          <text y={y < 52 ? 43 : -32} textAnchor="middle" fill="white" fontSize="22" fontWeight="700">{["A", "B", "C"][i]}</text>
          <circle r="34" fill="transparent" role="slider" tabIndex={0} className={styles.pin}
            aria-label={["A", "B", "C"][i] + " 측정점 가로 위치"}
            aria-valuemin={-47} aria-valuemax={47} aria-valuenow={Math.round(positions[i] * 50)}
            onPointerDown={e => e.currentTarget.setPointerCapture(e.pointerId)}
            onPointerMove={e => {
              if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
              const matrix = e.currentTarget.ownerSVGElement!.getScreenCTM();
              if (!matrix) return;
              const point = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
              relocate(i, (point.x - 340 + 86 * (depths[i] - .5)) / 288);
            }}
            onKeyDown={e => {
              if (!["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) return;
              e.stopPropagation();
              e.preventDefault();
              const increment = e.key === "ArrowRight" || e.key === "ArrowUp" ? .02 : -.02;
              relocate(i, e.key === "Home" ? -.94 : e.key === "End" ? .94 : positions[i] + increment);
            }} />
        </g>
      ))}
      <text x="340" y="468" fill="white" textAnchor="middle" fontSize="23" aria-live="polite">
        총거리　{length.toFixed(1)} m
      </text>
    </svg>
  );
}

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
