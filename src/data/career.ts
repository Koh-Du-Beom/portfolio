import { FiAward, FiBox, FiCloud, FiCpu, FiDatabase, FiGitBranch,
  FiLayers, FiMonitor, FiServer, FiTool, FiTrendingUp, FiVideo } from "react-icons/fi";

// 이력서 원본의 CAREER와 UNIVERSITY EXPERIENCE를 기준으로 담당 업무와 성과를 2~3개 불릿으로 요약합니다.
export const experiences = [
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
    bullets: [
      "LangGraph 기반 RAG 에이전트 개발 실습",
      "여신 PM으로 상담 흐름 설계 및 31개 기능 검증",
      "SKTCH 화면 설계 전담 및 뉴스 검색 API 개발",
    ],
    work: [
      { id: "skala", name: "여신 · 다국어 병원 상담" },
      { id: "news-insight-agent", name: "SKTCH · 기업 뉴스 분석" },
    ],
  },
  {
    name: "디프리",
    period: "2024.12 – 2026.07.01",
    role: "소프트웨어 엔지니어",
    logo: "dpre.webp", tint: "#78ceff",
    activities: [
      { icon: FiBox, label: "3D 뷰어", detail: "React · Potree" },
      { icon: FiServer, label: "서버 개발", detail: "Spring Boot · MySQL" },
      { icon: FiGitBranch, label: "배포 자동화", detail: "GitHub Actions" },
    ],
    bullets: [
      "dpre.kr 프론트엔드 전담 및 API 공동 개발",
      "전송 비용 비교 후 R2로 이전 및 배포 자동화",
      "협회 프론트엔드 전담 및 예산 집계 기준 조율",
    ],
    work: [
      { id: "dpre-front", name: "비탈면 유지관리" },
      { id: "onprem", name: "폐쇄망 실증" },
      { id: "korea-slope", name: "협회 업무시스템" },
    ],
  },
  {
    name: "틸론",
    period: "2024.06 – 2024.08",
    role: "8주 현장실습 · 가상 데스크톱 운영",
    logo: "tilon-white.png", tint: "#70e8c2",
    activities: [
      { icon: FiMonitor, label: "가상 데스크톱", detail: "Dstation 9.0" },
      { icon: FiLayers, label: "계정 연동", detail: "Active Directory" },
      { icon: FiTool, label: "장애 대응", detail: "접속 환경 점검" },
    ],
    bullets: [
      "VDI 구축 및 Dstation 9.0과 Active Directory 연동",
      "네트워크·라이선스·레지스트리 장애 대응",
    ],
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
    bullets: [
      "틸론 WebRTC 다자간 통화·화면 공유 및 재접속 복구 구현",
      "코스콤 주식 분석 화면 개발 주도 및 관심종목 API 구현",
      "산학실전캡스톤 최우수상 수상",
    ],
    work: [
      { id: "capstone-4k-video", name: "틸론 · WebRTC 화상회의" },
      { id: "capstone", name: "코스콤 · 주식투자 포트폴리오" },
    ],
  },
];
