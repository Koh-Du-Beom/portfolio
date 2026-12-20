"use client";

import { type CSSProperties, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { FiArrowUpRight, FiMonitor, FiServer, FiUsers } from "react-icons/fi";
import { projects } from "@/data/projects";
import { presentations } from "@/data/presentations";
import ProjectArt from "@/components/ui/ProjectArt";
import { openProject } from "@/components/ui/ProjectViewer";
import styles from "./ExperienceSection.module.css";

const experiences = [
  {
    name: "SK AI Leader Academy",
    period: "2026.07 – 2026.12.18",
    role: "AI 서비스 개발",
    text: "첫 팀에서는 PM으로 다국어 병원 상담 서비스의 시나리오를 설계하고 응답 속도를 검증했습니다. 최종 프로젝트에서는 기업 뉴스 분석 서비스의 회원·관리자 화면과 API를 개발했습니다.",
    work: ["news-insight-agent", "skala"],
  },
  {
    name: "디프리",
    period: "2024.12 – 2026.07",
    role: "Software Engineer",
    text: "비탈면 유지관리 플랫폼의 프론트엔드를 전담하고 백엔드 API를 함께 개발했습니다. 3D 데이터를 Cloudflare R2로 옮기고 배포를 자동화했습니다. 폐쇄망 실증 때는 현장시험도 맡았습니다.",
    work: ["dpre-front", "onprem", "korea-slope"],
  },
  {
    name: "코스콤",
    period: "2024.09 – 2024.12",
    role: "전북대학교 산학실전캡스톤",
    text: "관심종목을 저장하고 약 2,400개 종목의 기술지표를 조회하는 화면과 API를 만들었습니다. 이 프로젝트로 전북대학교 산학실전캡스톤 최우수상을 받았습니다.",
    work: ["capstone"],
  },
  {
    name: "틸론 · 현장실습",
    period: "2024.06 – 2024.08",
    role: "가상 데스크톱 운영",
    text: "화상회의 캡스톤을 마치고 틸론에서 8주간 근무했습니다. Dstation 9.0과 Active Directory를 연결하며 발생한 장애를 네트워크, 라이선스, 레지스트리 문제로 나눠 해결했습니다.",
    work: [],
  },
  {
    name: "틸론 · 산학실전캡스톤",
    period: "2024.03 – 2024.06",
    role: "전북대학교 산학실전캡스톤",
    text: "화상회의에 들어가기 전에 카메라와 마이크 상태를 확인하는 화면을 만들었습니다. 통화 중에는 기기를 바꾸고 화면을 공유할 수 있게 했습니다.",
    work: ["capstone-4k-video"],
  },
];

function CareerEntry({ entry, active }: { entry: typeof experiences[number]; active: boolean }) {
  const item = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: item, offset: ["start end", "end start"] });
  const rotateX = useTransform(scrollYProgress, [0, .43, .58, 1], [-32, 0, 0, 32]);
  const scale = useTransform(scrollYProgress, [0, .43, .58, 1], [.78, 1, 1, .8]);
  const project = projects.find(p => p.id === entry.work[0]);
  const tint = project ? presentations[project.id].color : "#70e8b4";

  return (
    <article ref={item} className={styles.item} data-active={active}
      style={{ "--tint": tint } as CSSProperties}>
      <motion.div className={styles.panel} style={{ rotateX, scale }}>
        <div className={styles.cover}>
          <span>{entry.period}</span>
          <h3>{entry.name}</h3>
          <p>{entry.role}</p>
          {project ? (
            <>
              <div className={styles.art} data-work={project.id} aria-hidden>
                <ProjectArt project={project} />
              </div>
              <button className={styles.open} onClick={() => openProject(project.id)}
                aria-label={project.title + " 프로젝트 보기"} aria-haspopup="dialog">
                <FiArrowUpRight aria-hidden />
              </button>
            </>
          ) : (
            <div className={styles.network} aria-hidden>
              <FiMonitor /><i /><FiServer /><i /><FiUsers />
            </div>
          )}
        </div>
        <p>{entry.text}</p>
        {entry.work.length > 0 && (
          <div className={styles.links}>
            {entry.work.map(id => (
              <button key={id} onClick={() => openProject(id)} aria-haspopup="dialog">
                {presentations[id].name} <FiArrowUpRight aria-hidden />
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
