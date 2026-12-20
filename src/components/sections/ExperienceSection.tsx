"use client";

import { type CSSProperties, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { FiArrowUpRight, FiAward, FiBox, FiCloud, FiCpu, FiDatabase, FiGitBranch,
  FiLayers, FiMonitor, FiServer, FiTool, FiTrendingUp, FiVideo } from "react-icons/fi";
import ProjectLogo from "@/components/home/ProjectLogo";
import { openProject } from "@/components/ui/ProjectViewer";
import styles from "./ExperienceSection.module.css";

const experiences = [
  {
    name: "SK AI Leader Academy",
    period: "2026.07 – 2026.12.18",
    role: "AI 서비스 개발 교육 과정",
    logo: "skala.png", tint: "#bcabff",
    activities: [
      { icon: FiDatabase, label: "데이터 분석", detail: "Python · SQL" },
      { icon: FiCpu, label: "AI 에이전트", detail: "LangGraph · RAG" },
      { icon: FiCloud, label: "클라우드 배포", detail: "Docker · Kubernetes" },
    ],
    text: "Python과 SQL로 데이터를 정리하고, 관련 자료를 찾아 답하는 AI 에이전트를 만들었습니다. FastAPI로 모델을 연결해 배포하는 법도 배웠습니다. 첫 팀 프로젝트에서는 PM을, 최종 프로젝트에서는 풀스택 개발을 맡았습니다.",
    work: [
      { id: "skala", name: "여신 · 다국어 병원 상담" },
      { id: "news-insight-agent", name: "SKTCH · 기업 뉴스 분석" },
    ],
  },
  {
    name: "디프리",
    period: "2024.12 – 2026.07",
    role: "소프트웨어 엔지니어",
    logo: "dpre.webp", tint: "#78ceff",
    activities: [
      { icon: FiBox, label: "3D 뷰어", detail: "React · Potree" },
      { icon: FiServer, label: "서버 개발", detail: "Spring Boot · MySQL" },
      { icon: FiGitBranch, label: "배포 자동화", detail: "GitHub Actions" },
    ],
    text: "현장 조사원이 3D 지형을 측정하고 보고서를 작성하는 플랫폼의 화면 개발을 전담했습니다. 동료와 서버 API를 만들고, 대용량 파일을 Cloudflare R2로 옮겼습니다. 완주군 폐쇄망 실증 때는 현장 시험에도 참여했습니다.",
    work: [
      { id: "dpre-front", name: "비탈면 유지관리" },
      { id: "onprem", name: "폐쇄망 실증" },
      { id: "korea-slope", name: "협회 업무시스템" },
    ],
  },
  {
    name: "틸론",
    period: "2024.06 – 2024.08",
    role: "현장실습 · 가상 데스크톱 운영",
    logo: "tilon-white.png", tint: "#70e8c2",
    activities: [
      { icon: FiMonitor, label: "가상 데스크톱", detail: "Dstation 9.0" },
      { icon: FiLayers, label: "계정 연동", detail: "Active Directory" },
      { icon: FiTool, label: "장애 대응", detail: "접속 환경 점검" },
    ],
    text: "전북대학교와 틸론이 함께한 캡스톤을 마치고 여름방학에 8주간 실습했습니다. 가상 데스크톱과 계정 관리 시스템을 연결하고 네트워크, 라이선스, 레지스트리 설정을 점검해 접속 문제를 해결했습니다.",
    work: [],
  },
  {
    name: "전북대학교",
    period: "2019.03 – 2025.02",
    role: "컴퓨터공학부 졸업 · 산학실전캡스톤",
    logo: "jbnu.svg", tint: "#8eb9ff",
    activities: [
      { icon: FiVideo, label: "1학기 · 틸론", detail: "화상회의" },
      { icon: FiTrendingUp, label: "2학기 · 코스콤", detail: "주식 분석" },
      { icon: FiAward, label: "최우수상", detail: "코스콤 연계 과제" },
    ],
    text: "2024년 두 학기 동안 기업과 함께 프로젝트를 진행했습니다. 1학기에는 화상회의에 들어가기 전 카메라와 마이크를 확인하는 화면을, 2학기에는 약 2,400개 종목의 기술지표를 비교하는 화면과 API를 만들었습니다.",
    work: [
      { id: "capstone-4k-video", name: "틸론 · WebRTC 화상회의" },
      { id: "capstone", name: "코스콤 · 주식투자 포트폴리오" },
    ],
  },
];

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
        <p>{entry.text}</p>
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
