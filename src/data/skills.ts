export interface Example {
  title: string;
  project: string;
  caseId?: string;
}

export const skills = [
  {
    name: "Frontend",
    title: "3D 지형 측정부터 보고서까지",
    text: "React와 TypeScript로 현장 조사 화면을 개발했습니다. Three.js와 jQuery 기반의 3D 뷰어를 확장해 측정값과 현장 사진을 보고서 7종에 바로 담을 수 있게 했습니다.",
    tools: ["React", "TypeScript", "Next.js", "TanStack Query", "Three.js", "jQuery"],
    examples: [
      { title: "3D 지형에서 구간별 거리와 총거리 측정", project: "dpre-front" },
      { title: "Next.js로 기업 연표와 근거 기사 연결", project: "news-insight-agent" },
      { title: "약 2,400개 종목 중 보이는 행만 렌더링", project: "capstone", caseId: "virtual-list" },
      { title: "Web Audio API로 회의 전 마이크 점검", project: "capstone-4k-video", caseId: "microphone" },
    ],
  },
  {
    name: "Backend",
    title: "트랜잭션과 쿼리 최적화",
    text: "이미지를 교체할 때 DB 커밋이 끝난 뒤에만 원본을 삭제하도록 바꿨습니다. SKTCH에서는 기업마다 따로 조회하던 연관 데이터를 QueryDSL로 일괄 조회했습니다.",
    tools: ["Java", "Spring Boot", "JPA", "QueryDSL", "MySQL", "PostgreSQL"],
    examples: [
      { title: "이미지 교체가 실패할 때 원본 유지", project: "dpre-front", caseId: "images" },
      { title: "기업 100곳의 연관 쿼리 200회 → 2회", project: "news-insight-agent", caseId: "queries" },
    ],
  },
  {
    name: "Cloud & Infra",
    shortName: "Infra",
    title: "3D 데이터 저장과 배포",
    text: "3D 데이터를 Cloudflare R2로 옮기고, 뷰어가 요청한 구간만 Workers로 전송했습니다. GitHub Actions로 빌드와 전송을 자동화하고 Docker Compose로 서비스를 배포했습니다.",
    tools: ["Docker", "nginx", "GitHub Actions", "Cloudflare R2", "Cloudflare Workers", "MinIO"],
    examples: [
      { title: "Cloudflare R2 이전과 월 예상 비용 비교", project: "dpre-front", caseId: "r2" },
      { title: "nginx 경유 시 MinIO의 403 오류 해결", project: "onprem", caseId: "proxy" },
    ],
  },
  {
    name: "AI & Data",
    title: "AI 분석 결과와 근거 연결",
    text: "SKALA에서 검색 증강 생성(RAG)과 모델 서빙을 실습했습니다. SKTCH에서는 AI 엔지니어와 함께 분석 상태를 조회하는 API와 뉴스·미팅 기록에서 근거를 확인하는 화면을 만들었습니다.",
    tools: ["Python", "SQL", "LangChain", "LangGraph", "FastAPI"],
    examples: [
      { title: "여러 사용자의 분석 요청을 하나로 처리", project: "news-insight-agent", caseId: "radar" },
      { title: "예산 변경 후 지역·언어 조건 유지 확인", project: "skala", caseId: "conditions" },
    ],
  },
  {
    name: "QA & Monitoring",
    shortName: "Testing",
    title: "응답 시간 측정과 화면 검증",
    text: "Grafana에서 서비스 9개의 로그를 모아 보고, 상담의 첫 응답과 답변 완료 시간을 따로 측정했습니다. Playwright 검사에서 놓친 화면 오류는 실제 Safari에서 재현했습니다.",
    tools: ["Playwright", "Grafana", "Loki", "Prometheus"],
    examples: [
      { title: "중국어 답변 완료 시간 비교", project: "skala", caseId: "latency" },
      { title: "Safari에서만 잘리던 미리보기", project: "news-insight-agent", caseId: "safari" },
    ],
  },
  {
    name: "AI-assisted Development",
    shortName: "AI Tools",
    title: "AI 작업 분담과 결과 검증",
    text: "Claude Code에 예산 API 연동과 두 화면 수정을 나눠 맡겼습니다. 코드를 합친 뒤 운영비와 사업비가 섞이지 않는지 직접 확인했습니다. 다국어 상담에서는 Codex가 답변마다 내린 판정과 근거를 정리했습니다.",
    tools: ["Claude Code", "Codex"],
    examples: [
      { title: "Claude Code로 운영비 기능을 병렬 개발", project: "korea-slope", caseId: "budget" },
      { title: "Codex로 상담 답변 120건 평가", project: "skala", caseId: "evaluation" },
    ],
  },
];
