export interface Example {
  title: string;
  project: string;
  caseId?: string;
}

export const skills = [
  {
    name: "Frontend",
    title: "3D 뷰어와 업무 화면",
    text: "사진을 찍은 위치를 3D 지형에 표시하고 측정값을 보고서까지 연결했습니다. 기업 분석 화면에서는 사건의 날짜와 근거 기사를 함께 볼 수 있도록 구성했습니다.",
    tools: ["React", "TypeScript", "Three.js", "Potree", "Next.js", "TanStack Query", "Zustand", "Vite", "MUI", "Chart.js"],
    examples: [
      { title: "3D 지형에서 연속 거리 측정", project: "dpre-front" },
      { title: "약 2,400개 종목을 가상 목록으로 표시", project: "capstone" },
      { title: "회의 전 마이크 입력 점검", project: "capstone-4k-video" },
    ],
  },
  {
    name: "Backend",
    title: "API와 데이터 처리",
    text: "이미지 파일을 교체하다 생기는 저장소와 DB의 불일치를 다뤘습니다. SKTCH에서는 기업 조회 쿼리를 줄이고 중복 분석 요청이 같은 실행을 공유하도록 했습니다.",
    tools: ["Java", "Spring Boot", "JPA", "QueryDSL", "MySQL", "PostgreSQL", "JWT"],
    examples: [
      { title: "이미지 교체가 실패할 때 원본 유지", project: "dpre-front", caseId: "images" },
      { title: "관리자 목록의 연관 SQL 200회 → 2회", project: "news-insight-agent", caseId: "queries" },
    ],
  },
  {
    name: "Cloud & Infra",
    title: "3D 데이터 저장과 배포",
    text: "비탈면 플랫폼의 스토리지를 Cloudflare R2로 이전하고 GitHub Actions로 배포를 자동화했습니다. 폐쇄망 실증에서는 내부 스토리지와 분석 엔진을 연결했습니다.",
    tools: ["Cloudflare R2", "Cloudflare Workers", "NCP Cloud Functions", "Docker", "nginx", "GitHub Actions", "MinIO", "Linux"],
    examples: [
      { title: "Cloudflare R2 이전과 월 예상 비용 비교", project: "dpre-front", caseId: "r2" },
      { title: "폐쇄망에서 파일 전송과 접근 권한 검증", project: "onprem" },
    ],
  },
  {
    name: "AI & Data",
    title: "AI 분석 결과와 근거 연결",
    text: "SKALA에서 문서 검색과 답변 생성, 모델 서빙을 실습했습니다. 팀 프로젝트에서는 AI 엔지니어와 함께 뉴스와 미팅 기록을 검토하는 화면과 분석 상태 조회 API를 만들었습니다.",
    tools: ["Python", "SQL", "LangChain", "LangGraph", "RAG", "FastAPI", "MLflow"],
    examples: [
      { title: "여러 사용자의 분석 요청을 하나로 처리", project: "news-insight-agent", caseId: "radar" },
      { title: "대화에서 조건 하나만 바꾸는 시나리오 검증", project: "skala" },
    ],
  },
  {
    name: "QA & Monitoring",
    title: "사용자 화면에서 결과 확인",
    text: "다국어 상담 서비스의 로그를 한곳에서 확인하고 첫 응답과 답변 완료를 따로 측정했습니다. 브라우저 자동 검사에서 놓친 오류는 실제 Safari에서 재현했습니다.",
    tools: ["Playwright", "Grafana", "Loki", "Alloy", "Prometheus"],
    examples: [
      { title: "중국어 답변 완료 시간 비교", project: "skala", caseId: "latency" },
      { title: "Safari에서만 잘리던 미리보기", project: "news-insight-agent", caseId: "safari" },
    ],
  },
  {
    name: "Design & Collaboration",
    title: "기획과 구현 사이의 검수 기준",
    text: "협회 담당자와 예산 규칙을 정하고, AI에 맡길 변경 범위와 직접 확인할 항목을 나눴습니다. SKTCH에서는 Figma 시안을 구현 화면과 같은 데이터로 비교했습니다.",
    tools: ["Figma", "Claude Code", "Codex", "GitHub Projects", "Notion"],
    examples: [
      { title: "운영비 항목 추가와 통합 검수", project: "korea-slope", caseId: "budget" },
      { title: "기업 연표와 근거 기사 화면 설계", project: "news-insight-agent" },
    ],
  },
];
