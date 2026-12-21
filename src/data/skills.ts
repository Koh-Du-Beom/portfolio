export interface Example {
  title: string;
  project: string;
  caseId?: string;
}

export const skills = [
  {
    name: "Frontend",
    title: "React 상태 관리와 렌더링 최적화",
    text: "React에서 데이터 조회 로직을 커스텀 훅으로 분리합니다. TanStack Query로 서버 응답을 캐싱하고, 검색 조건과 뷰어 설정은 Zustand로 관리합니다.",
    tools: ["React", "TypeScript", "Next.js", "TanStack Query", "Zustand", "Three.js"],
    examples: [
      { title: "가상 스크롤로 목록 렌더링 최적화", project: "capstone", caseId: "virtual-list" },
      { title: "폴링으로 AI 분석 진행 상태 동기화", project: "news-insight-agent", caseId: "radar" },
      { title: "Potree 점군 좌표로 3D 거리 계산", project: "dpre-front", caseId: "measurement" },
      { title: "OpenVidu로 영상 스트림 발행·구독", project: "capstone-4k-video" },
    ],
  },
  {
    name: "Backend",
    title: "API 성능 최적화와 트랜잭션 관리",
    text: "Spring Boot에서 JPA가 실행한 SQL을 분석해 반복 조회를 줄입니다. 파일과 DB를 함께 변경할 때는 트랜잭션 범위를 정하고 실패한 작업을 되돌리는 보상 로직을 구현합니다.",
    tools: ["Java", "Spring Boot", "JPA", "QueryDSL", "PostgreSQL", "MySQL"],
    examples: [
      { title: "QueryDSL 일괄 조회로 JPA N+1 해소", project: "news-insight-agent", caseId: "queries" },
      { title: "트랜잭션 분리로 이미지 원본 보존", project: "dpre-front", caseId: "images" },
    ],
  },
  {
    name: "Cloud & Infra",
    shortName: "Infra",
    title: "배포 자동화와 클라우드 이전",
    text: "GitHub Actions로 브랜치별 빌드와 배포를 자동화합니다. Docker Compose로 서비스를 실행하고 nginx 리버스 프록시로 요청을 각 서비스에 전달합니다.",
    tools: ["Docker", "GitHub Actions", "nginx", "NCP", "Cloudflare R2", "MinIO"],
    examples: [
      { title: "R2 이전 후 해시로 파일 무결성 검증", project: "dpre-front", caseId: "r2" },
      { title: "GCP에서 뉴스 수집·발행 통합 테스트", project: "news-insight-agent" },
      { title: "nginx 헤더 수정으로 MinIO 403 해결", project: "onprem", caseId: "proxy" },
    ],
  },
  {
    name: "AI & Data",
    title: "RAG 구현과 AI 응답 평가",
    text: "야르럭 개인 실습에서 LangChain과 FAISS로 수하물 규정을 검색하고, 모델이 인용한 조항이 항공편 조건에 맞는지 검증했습니다. 여신 팀 프로젝트에서는 같은 질문을 반복해 버전별 답변 품질을 비교했습니다.",
    tools: ["Python", "SQL", "LangChain", "FAISS", "LangGraph", "FastAPI"],
    examples: [
      { title: "AI 답변 120건의 자동 평가 결과 비교", project: "skala", caseId: "evaluation" },
      { title: "AI 판정 근거로 뉴스·미팅 기록 연동", project: "news-insight-agent", caseId: "radar" },
    ],
    link: {
      name: "야르럭 · SKALA 개인 실습",
      icon: "Yarrlug",
      title: "노선 필터로 RAG 인용 오류 해결",
      href: "/projects/toy#yarrlug",
    },
  },
  {
    name: "QA & Monitoring",
    shortName: "Testing",
    title: "브라우저 테스트와 응답 시간 모니터링",
    text: "Playwright로 브라우저 엔진과 화면 너비별 회귀 테스트를 자동화합니다. Alloy로 수집한 서비스 로그를 Loki에 저장하고 Grafana에서 시나리오별 응답 시간을 확인합니다.",
    tools: ["Playwright", "Grafana", "Loki", "Alloy", "Prometheus"],
    examples: [
      { title: "Playwright로 레이아웃 회귀 테스트", project: "news-insight-agent", caseId: "safari" },
      { title: "SSE로 첫 응답과 완료 시간 분리 측정", project: "skala", caseId: "latency" },
    ],
  },
  {
    name: "AI-assisted Development",
    shortName: "AI Tools",
    title: "AI 코딩 도구 활용과 코드 검수",
    text: "Claude Code에 업무 규칙과 API 명세를 제공하고 화면 구현과 API 연동을 나눠 맡깁니다. 생성된 코드를 검토한 뒤 실제 사용 시나리오로 동작을 검증합니다.",
    tools: ["Claude Code", "Codex"],
    examples: [
      { title: "Claude Code로 결재 화면 병렬 개발", project: "korea-slope", caseId: "budget" },
    ],
    link: {
      name: "WAW Discord Bot · Toy Projects",
      icon: "Discord",
      title: "Codex로 화면 공유 감지 로직 구현",
      href: "/projects/toy#waw",
    },
  },
];
