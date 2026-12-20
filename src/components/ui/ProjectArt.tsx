import Image from "next/image";
import { useId, useState } from "react";
import type { Project } from "@/data/projects";
import { elevation } from "@/components/home/terrain";
import styles from "./ProjectArt.module.css";

function coordinate(x: number, z: number) {
  return [Math.round(340 + x * 288 - 86 * (z - .5)), Math.round(241 + z * 179 - elevation(x, z) * 270)];
}

const profiles = Array.from({ length: 55 }, (_, row) => (
  Array.from({ length: 145 }, (_, i) => coordinate(i / 72 - 1, row / 54).join(",")).join(" ")
));
const depths = [.57, .48, .72];
const starts = [-.66, .14, .71];

function Measurement({ step }: { step?: number }) {
  const clip = useId();
  const [positions, setPositions] = useState(starts);
  const pins = positions.slice(0, (step ?? 2) + 1).map((x, i) => coordinate(x, depths[i]));
  function relocate(index: number, x: number) {
    setPositions(points => points.map((p, i) => i === index ? Math.max(-.94, Math.min(.94, x)) : p));
  }
  // Illustrative terrain. One coordinate unit represents 50 metres on each axis.
  const length = pins.slice(1).reduce((sum, _, i) => {
    const x = positions[i], z = depths[i], x2 = positions[i + 1], z2 = depths[i + 1];
    return sum + Math.hypot(x - x2, z - z2, elevation(x, z) - elevation(x2, z2)) * 50;
  }, 0);
  return (
    <svg viewBox="0 0 680 480" aria-hidden={step === undefined}>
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
      <polyline key={step} className={styles.path} points={pins.join(" ")}
        fill="none" pathLength={1} stroke="white" strokeWidth="3" />
      {pins.map(([x, y], i) => (
        <g key={i} transform={"translate(" + x + " " + y + ")"}>
          <circle r="10" stroke="white" strokeWidth="3" fill="#1267ff" />
          <circle r="17" className={styles.ping} fill="none" stroke="white" />
          <text y={y < 52 ? 43 : -32} textAnchor="middle" fill="white" fontSize="22" fontWeight="700">{["A", "B", "C"][i]}</text>
          {step !== undefined && (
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
          )}
        </g>
      ))}
      {step !== undefined && (
        <text x="340" y="468" fill="white" textAnchor="middle" fontSize="23" aria-live="polite">
          예시 지형　·　{length.toFixed(1)} m　·　측정점을 좌우로 드래그
        </text>
      )}
    </svg>
  );
}

function Ledger({ step }: { step?: number }) {
  return (
    <div className={styles.ledger}>
      <div className={styles.paper}>
        <span>지출품의서</span>
        <i /><i /><i />
      </div>
      <div className={styles.paper}>
        <small>예시 문서</small>
        <strong>{step === 0 ? "지출품의서" : "지출결의서"}</strong>
        <i /><i />
        <div>협회 운영비 <b>250,000원</b></div>
        <i /><i />
        <span className={styles.seal} key={step}>{step === 1 ? "결재 중" : "승인"}</span>
      </div>
      <div key={"sum" + step} className={styles.total}>
        <small>집행액</small>
        <strong>{step === 0 || step === 1 ? "0" : "250,000"}원</strong>
      </div>
    </div>
  );
}

function Screens({ project, step }: { project: Project; step?: number }) {
  const images = project.screenshots!;
  if (step !== undefined) {
    const shot = images[[0, 2, 1][step]];
    return (
      <a className={styles.detail} href={shot.src} target="_blank" rel="noreferrer" aria-label={shot.caption + " 원본 보기"}>
        <Image key={shot.src} src={shot.src} loading="eager" width={shot.width} height={shot.height}
          alt={shot.caption} sizes="(max-width: 760px) 90vw, 56vw" />
        <span>원본 보기 ↗</span>
      </a>
    );
  }
  const news = project.id === "news-insight-agent";
  return (
    <div className={news ? styles.shots : styles.screen}>
      {(news ? images.slice(0, 2) : images.slice(0, 1)).map(image => (
        <Image key={image.src} src={image.src} loading="eager" width={image.width} height={image.height}
          sizes="(max-width: 760px) 85vw, 46vw" alt={image.caption} draggable={false} />
      ))}
      {project.id === "dpre-front" && <span className={styles.beam} />}
    </div>
  );
}

function Network({ step }: { step?: number }) {
  const names = ["저장망", "분석망", "출력망"];
  return (
    <svg viewBox="0 0 680 480" aria-hidden>
      {names.map((name, i) => (
        <g key={name} transform={"translate(" + (i * 224 + 116) + " 196)"}>
          {i < 2 && <path d="M52 0H174" stroke="currentColor" fill="none" strokeWidth="4" strokeDasharray="6 9" className={styles.link} />}
          {[3, 2, 1, 0].map(n => (
            <path key={n} transform={"translate(0 " + (n * 27 - 54) + ")"}
              d="M-84 0 0 -46 84 0 0 46Z" strokeWidth="2" stroke="currentColor"
              fill={step === i || (step === undefined && n === 0) ? "currentColor" : "#102536"}
              className={styles.plane} style={{ animationDelay: (n - i) * -.44 + "s" }} />
          ))}
          <text y="156" textAnchor="middle" fontSize="26" fill="currentColor">{name}</text>
        </g>
      ))}
    </svg>
  );
}

function Diagram({ id, step }: { id: string; step?: number }) {
  const selected = step ?? 1;
  switch (id) {
    case "onprem":
      return <Network step={step} />;
    case "dpre-front":
      return <Measurement step={step} />;
    case "korea-slope":
      return <Ledger step={step} />;
    case "capstone":
    case "capstone-4k-video":
      return (
        <svg viewBox="0 0 680 480" className={styles.chart}>
          {Array.from({ length: 44 }, (_, i) => {
            const stock = id === "capstone";
            const h = Math.round(42 + Math.pow(Math.sin(i * .31 + selected), 2) * (stock ? 59 : 215) + 35 * Math.sin(i));
            const y = stock ? Math.round(355 - i * 5.6 + 56 * Math.sin(i * .3 + selected)) : 240;
            return (
              <g key={i} fill={stock && i % 4 < 2 ? "#899dff" : "currentColor"}
                className={styles.bar} style={{ animationDelay: -i * .13 + "s" }}>
                <rect x={i * 15 + 12} y={y - h / 2} rx={stock ? 1 : 6} width="11" height={h} />
                {stock && <rect x={i * 15 + 16} y={y - h / 2 - 20} width="2" height={h + 40} />}
              </g>
            );
          })}
        </svg>
      );
    case "skala":
      return (
        <div className={styles.chat}>
          {["안녕하세요", "您好", "Hello"].map((word, i) => (
            <strong key={word} data-active={selected === i}>{word}</strong>
          ))}
        </div>
      );
  }
}

export default function ProjectArt({ project, step }: { project: Project; step?: number }) {
  const showImage = project.screenshots && (step === undefined || project.id === "news-insight-agent");
  return (
    <div className={styles.art}>
      {showImage ? <Screens project={project} step={step} /> : <Diagram id={project.id} step={step} />}
    </div>
  );
}
