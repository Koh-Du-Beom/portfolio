import { type ReactNode } from "react";
import {
  SiReact,
  SiTypescript,
  SiNextdotjs,
  SiVite,
  SiJquery,
  SiTailwindcss,
  SiReactquery,
  SiThreedotjs,
  SiChartdotjs,
  SiFramer,
  SiSpringboot,
  SiSpringsecurity,
  SiHibernate,
  SiMysql,
  SiPostgresql,
  SiWebgl,
  SiPython,
  SiFastapi,
  SiKubernetes,
  SiGrafana,
  SiLangchain,
  SiLanggraph,
  SiPrometheus,
  SiMlflow,
  SiJsonwebtokens,
  SiDocker,
  SiGithubactions,
  SiNginx,
  SiCloudflare,
  SiMinio,
  SiPortainer,
  SiLinux,
  SiClaude,
  SiOpenai,
} from "react-icons/si";
import { FiActivity, FiCloud, FiDatabase, FiMonitor, FiServer, FiTerminal } from "react-icons/fi";
import { FaMasksTheater } from "react-icons/fa6";
import { GiBearFace } from "react-icons/gi";
import { HiServer, HiLink } from "react-icons/hi";
import { FaJava, FaLayerGroup, FaSearch } from "react-icons/fa";

const S = 16;

export const categoryIcons: Record<string, ReactNode> = {
  Frontend: <FiMonitor />,
  Backend: <FiServer />,
  "Cloud & Infra": <FiCloud />,
  "AI & Data": <FiDatabase />,
  "QA & Monitoring": <FiActivity />,
  "AI-assisted Development": <FiTerminal />,
};

export const skillIcons: Record<string, ReactNode> = {
  // Frontend
  React: <SiReact size={S} color="#61DAFB" />,
  TypeScript: <SiTypescript size={S} color="#3178C6" />,
  "Next.js": <SiNextdotjs size={S} color="currentColor" />,
  Vite: <SiVite size={S} color="#646CFF" />,
  jQuery: <SiJquery size={S} color="#318ed0" />,
  "Tailwind CSS": <SiTailwindcss size={S} color="#06B6D4" />,
  Zustand: <GiBearFace size={S} color="#764ABC" />,
  "TanStack Query": <SiReactquery size={S} color="#FF4154" />,
  "Three.js": <SiThreedotjs size={S} color="currentColor" />,
  WebGL: <SiWebgl size={S} color="#990000" />,
  "Chart.js": <SiChartdotjs size={S} color="#FF6384" />,
  "Framer Motion": <SiFramer size={S} color="#0055FF" />,

  // Backend
  Java: <FaJava size={S} color="#ED8B00" />,
  "Spring Boot": <SiSpringboot size={S} color="#6DB33F" />,
  "Spring Security": <SiSpringsecurity size={S} color="#6DB33F" />,
  JPA: <SiHibernate size={S} color="#59666C" />,
  QueryDSL: <FaSearch size={S} color="#4A90D9" />,
  MySQL: <SiMysql size={S} color="#4479A1" />,
  PostgreSQL: <SiPostgresql size={S} color="#4169E1" />,
  JWT: <SiJsonwebtokens size={S} color="#D63AFF" />,

  // Infra
  Docker: <SiDocker size={S} color="#2496ED" />,
  "GitHub Actions": <SiGithubactions size={S} color="#2088FF" />,
  nginx: <SiNginx size={S} color="#009639" />,
  Cloudflare: <SiCloudflare size={S} color="#F38020" />,
  "Cloudflare R2": <SiCloudflare size={S} color="#F38020" />,
  "Cloudflare Workers": <SiCloudflare size={S} color="#F38020" />,
  NCP: <HiServer size={S} color="#03C75A" />,
  "Naver Cloud": <HiServer size={S} color="#03C75A" />,
  "NAVER Cloud Platform": <HiServer size={S} color="#03C75A" />,
  "NCP Cloud Functions": <HiServer size={S} color="#03C75A" />,
  "MinIO S3": <SiMinio size={S} color="#C72E49" />,
  MinIO: <SiMinio size={S} color="#C72E49" />,
  Portainer: <SiPortainer size={S} color="#13BEF9" />,
  Linux: <SiLinux size={S} color="#FCC624" />,

  // Architecture
  "Microservices Architecture (MSA)": <FaLayerGroup size={S} color="#A78BFA" />,
  "Serverless Architecture": <HiServer size={S} color="#22D3EE" />,
  FSD: <FaLayerGroup size={S} color="#A78BFA" />,
  "Feature-based Architecture": <FaLayerGroup size={S} color="#A78BFA" />,
  "REST API \uC124\uACC4": <HiLink size={S} color="#60A5FA" />,
  "Claude Code · Multi-Agent Workflow": <SiClaude size={S} color="#D97757" />,
  "Claude Code": <SiClaude size={S} color="#D97757" />,
  Codex: <SiOpenai size={S} />,
  // SKALA 교육·실습
  Python: <SiPython size={S} color="#3776AB" />,
  SQL: <HiServer size={S} color="#4479A1" />,
  LangChain: <SiLangchain size={S} color="currentColor" />,
  LangGraph: <SiLanggraph size={S} />,
  FastAPI: <SiFastapi size={S} color="#009688" />,
  MLflow: <SiMlflow size={S} color="#0194E2" />,
  Kubernetes: <SiKubernetes size={S} color="#326CE5" />,
  Grafana: <SiGrafana size={S} color="#F46800" />,
  Playwright: <FaMasksTheater size={S} color="#45af51" />,
  Prometheus: <SiPrometheus size={S} color="#E6522C" />,
  Loki: <SiGrafana size={S} color="#F46800" />,
  Tempo: <SiGrafana size={S} color="#F46800" />,
};
