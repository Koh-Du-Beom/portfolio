export interface Screenshot {
  label: string;
  caseId?: string;
  src: string;
  caption: string;
  width: number;
  height: number;
}

export interface Project {
  id: string;
  organization: string;
  period: string;
  title: string;
  role: string;
  description: string;
  contributions: [string, string][];
  outcomes?: [label: string, value: string, context?: string][];
  stack: [group: string, tools: string[]][];
  screenshots?: Screenshot[];
  links?: { label: string; href: string }[];
  caseHeading?: string;
}

export const projects: Project[] = [
  {
    id: "dpre-front",
    organization: "디프리",
    period: "2024.12 – 2026.06",
    title: "비탈면 유지관리 플랫폼 · dpre.kr",
    role: "프론트엔드 전담 · API 공동 개발 · 서버 구축 및 배포",
    description: "현장 조사자가 비탈면을 3D로 측정하고 법정 조사 보고서를 작성하는 서비스입니다.",
    contributions: [
      ["3D 뷰어", "Potree에 연속 거리와 다중 높이 측정 도구를 추가하고 GPS 좌표로 사진을 지형에 연결했습니다."],
      ["백엔드", "이미지 교체 실패 시 원본을 유지하도록 API를 개선했습니다. 백엔드 커밋 272건 중 73건을 작성했습니다."],
      ["인프라", "NCP에서 서명 URL을 발급해 대용량 파일을 이어 올리도록 구현하고 Workers로 3D 데이터를 구간별로 제공했습니다. 전송 비용을 비교해 R2로 이전하고 브랜치별 배포를 자동화했습니다."],
      ["분석 알림", "GPU 분석 중 화면을 닫아도 결과를 받을 수 있도록 메일 알림을 제안했습니다. 엔진 담당자의 분석 API를 연동하고 완료·실패 알림 함수를 개발했습니다."],
    ],
    outcomes: [
      ["월 예상 비용 절감", "약 60%", "약 100만 → 40만 원"],
      ["법정 조사 보고서", "7종", "사진·측정값 PDF 출력"],
      ["단위 테스트", "30개", "이미지 처리·복구"],
    ],
    stack: [
      ["화면", ["React", "TypeScript", "Three.js", "Potree"]],
      ["서버", ["Java", "Spring Boot", "JPA", "QueryDSL", "MySQL"]],
      ["전송", ["NCP Cloud Functions", "Cloudflare R2", "Workers"]],
      ["배포", ["GitHub Actions", "Docker Compose", "nginx"]],
    ],
    screenshots: [
      { label: "3D 거리 측정", caseId: "measurement", src: "/projects/slope-field-photos.png", width: 1306, height: 779, caption: "점군 위에 표시한 구간별 거리와 촬영 위치별 현장 사진" },
      { label: "조사 평가표", src: "/projects/slope-platform.jpeg", width: 1600, height: 900, caption: "3D 지형을 보면서 작성하는 현장 조사 평가표" },
    ],
    links: [{ label: "dpre.kr", href: "https://dpre.kr/" }],
    caseHeading: "3D 측정과 파일 처리",
  },
  {
    id: "onprem",
    organization: "디프리",
    period: "2025.09 – 2026.06",
    title: "규제샌드박스 폐쇄망 실증",
    role: "내부망 구축 · 보안업체 연동 조율 · 공인시험 대응",
    description: "완주군 담당자가 폐쇄망에서 급경사지 촬영 자료를 분석하고 결과를 확인하는 서비스입니다.",
    contributions: [
      ["인프라", "자료 저장과 분석, 결과 열람을 분리하고 내부 스토리지를 분석 엔진과 연동했습니다."],
      ["현장 운영", "외부 보안업체 두 곳과 인증 연동을 조율했습니다. 완주군 업무용 PC에 실행 정책을 적용한 뒤 현장에서 사용할 절차를 인계했습니다."],
      ["공인시험", "국토교통과학기술진흥원(KAIA)의 현장점검에 대응하고 KS X ISO/IEC 25023에 따라 보안과 파일 전송 정확성 시험 절차를 작성했습니다."],
    ],
    stack: [
      ["인프라", ["Docker", "nginx", "MinIO"]],
      ["보안", ["VPN", "TLS", "OTP", "AppLocker"]],
    ],
    caseHeading: "현장 검증과 인계",
  },
  {
    id: "korea-slope",
    organization: "디프리",
    period: "2026.01 – 2026.06",
    title: "한국급경사지안전협회 업무 시스템",
    role: "프론트엔드 전담 · 결재·예산 집행 기준 조율",
    description: "협회 실무자가 전자결재와 사업별 예산 집행을 한곳에서 관리하는 서비스입니다.",
    contributions: [
      ["화면 개발", "전자결재·예산·사업 관리 화면을 FSD 기반으로 개발했습니다. 조직도에서 결재선을 정하고, 전자서명을 거쳐 문서를 PDF로 출력할 수 있게 했습니다."],
      ["예산 관리", "실무자·백엔드 담당자와 최종 승인된 결의만 집행액에 반영하기로 합의했습니다. 같은 품의를 두 번 처리할 위험을 제기하고, 결의에 연결되지 않은 승인 건만 선택하도록 구현했습니다."],
      ["AI 활용", "Claude Code가 협회 정책과 API 명세를 참조하도록 개발 환경을 설계했습니다. 생성된 코드를 검토하고 실제 화면에서 정책대로 동작하는지 확인했습니다."],
      ["업무 인계", "협회 요구사항과 구현 화면을 하나씩 연결한 문서와 사용자 매뉴얼을 인계했습니다."],
    ],
    outcomes: [
      ["운영비 추가·검수", "약 20분", "유사 작업 약 1시간 · 단일 사례"],
      ["화면 개발 기여도", "100%"],
      ["AI 환경 설계·검수", "100%"],
    ],
    stack: [
      ["화면", ["React", "TypeScript", "Vite", "MUI"]],
      ["상태", ["TanStack Query", "Zustand"]],
      ["도구", ["jsPDF", "Claude Code"]],
    ],
    screenshots: [
      { label: "전자결재", src: "/projects/association-approval-route.png", caption: "현장조사 계획 품의와 담당자별 결재 상태", width: 1154, height: 665 },
      { label: "사업 예산", caseId: "budget", src: "/projects/association-budget.png", caption: "사업별 집행액과 소진율, 품의 대비 결의 완료율", width: 1794, height: 374 },
    ],
    caseHeading: "AI 개발 위임과 검수",
  },
  {
    id: "news-insight-agent",
    organization: "SK AI Leader Academy",
    period: "2026.11 – 2026.12",
    title: "SKTCH · News Insight Agent",
    role: "5인 팀 · 화면 설계 전담 · 회원·관리자 화면과 API 개발",
    description: "스타트업 뉴스와 과거 미팅 기록을 AI로 분석해 협업 기회를 찾는 서비스입니다.",
    contributions: [
      ["화면 설계", "Figma로 기업 탐색과 운영 화면을 설계하고 Next.js로 구현했습니다. AI 엔지니어의 분석 결과를 연동해 최근 3개월의 사건과 근거 기사를 함께 볼 수 있게 했습니다."],
      ["API 개발", "기업 등록, 뉴스 검색, 주간 브리핑 발행, 협업 Radar 상태 조회 API를 개발했습니다. 통합 PR을 포함해 팀에서 병합한 PR 130건 중 82건을 작성했습니다."],
      ["이관 검증", "이관 문서 5종을 작성하고 새로운 GCP 환경에서 뉴스 수집부터 브리핑 발행까지 검증했습니다."],
    ],
    outcomes: [
      ["뉴스 검색 시간 단축", "96%", "로컬 9.543초 → 0.377초"],
      ["기업 목록 연관 SQL", "200회 → 2회", "관리자 화면 100곳"],
      ["레이아웃 검사 통과", "540회", "엔진 3종 · 너비 4종"],
    ],
    stack: [
      ["화면", ["Next.js", "TypeScript"]],
      ["서버", ["Spring Boot", "JPA", "QueryDSL", "PostgreSQL"]],
      ["검증", ["Playwright"]],
    ],
    screenshots: [
      { label: "주간 브리핑", src: "/projects/sktch/weekly-briefing.png", caption: "주간 브리핑의 핵심 변화와 근거 기사", width: 2400, height: 2186 },
      { label: "협업 Radar", caseId: "radar", src: "/projects/radar-progress.png", caption: "협업 Radar의 분석 진행 상황과 뉴스·미팅 근거", width: 2400, height: 1800 },
      { label: "사건 연표", caseId: "timeline", src: "/projects/sktch/company-insight.png", caption: "기업별 최근 3개월의 사건 연표와 월별 근거", width: 2200, height: 1320 },
    ],
    links: [
      { label: "샘플 데이터 데모", href: "https://news-insight-agent.dubeom.com/" },
      { label: "Figma 설계", href: "https://www.figma.com/design/RYCECXWZdcxYlBwrKdteJu/SKTCH?node-id=0-1" },
    ],
    caseHeading: "분석 요청과 서비스 성능",
  },
  {
    id: "skala",
    organization: "SK AI Leader Academy",
    period: "2026.10",
    title: "여신 · 다국어 병원 상담",
    role: "6인 팀 PM · 서비스 설계, 통합 일정 조율 및 검증",
    description: "외국인 고객의 피부과·성형외과 상담과 예약, 시술 후 관리를 돕는 다국어 서비스입니다.",
    contributions: [
      ["통합 조율", "예시 응답으로 화면과 서버를 먼저 연결하자고 제안했습니다. AI 답변 개선과 통합 테스트를 병행하고, PR 검토와 병합, 최종 발표를 맡았습니다."],
      ["검증 설계", "서비스 설계서에 기능별 예상 동작을 적고, 성능 측정 계획에 첫 응답과 답변 완료 시점을 구분했습니다. 검증 결과서에는 잘못된 답변의 원인과 수정 전후 원문도 남겼습니다."],
      ["모니터링", "로컬 서비스 9개의 로그를 수집하고 Grafana에서 시나리오별 응답 시간을 확인할 수 있게 했습니다."],
    ],
    outcomes: [
      ["중국어 답변 완료", "약 70% 단축", "중앙값 14.7초 → 4.4초"],
      ["구현 기능 검증", "31개", "기획 4개 별도 구분"],
      ["반 내 프로젝트 평가", "팀 2위"],
    ],
    stack: [
      ["측정", ["SSE", "Prometheus", "Grafana"]],
      ["로그", ["Loki", "Alloy"]],
    ],
    screenshots: [
      { label: "통역 상담", src: "/projects/hospital-demo.png", caption: "영어로 상담하는 고객과 한국어로 응대하는 병원 상담사", width: 1170, height: 655 },
      { label: "AI 병원 검색", caseId: "conditions", src: "/projects/yeoshin/ai-search.gif", caption: "시술·지역·날짜에 맞는 병원 찾기", width: 480, height: 720 },
      { label: "상담사 연결", src: "/projects/yeoshin/handoff.gif", caption: "상담 요약을 확인하고 공유에 동의한 뒤 상담사에게 연결", width: 480, height: 720 },
      { label: "예약 요청", src: "/projects/yeoshin/booking.gif", caption: "시술과 가격, 방문 일시를 선택해 예약 요청", width: 480, height: 720 },
      { label: "예약 승인", src: "/projects/yeoshin/admin.gif", caption: "병원 관리자가 요청 내용을 검토하고 예약 승인", width: 960, height: 540 },
      { label: "사후 관리", src: "/projects/yeoshin/aftercare.png", caption: "시술 후 문의에 대한 안내와 병원 연결", width: 780, height: 1688 },
    ],
    caseHeading: "상담 시나리오와 응답 검증",
  },
  {
    id: "capstone",
    organization: "전북대학교 · 코스콤",
    period: "2024.09 – 2024.12",
    title: "SuperFantastic · 주식 분석",
    role: "프론트엔드 개발 주도 · 인증·관심종목 API 구현",
    description: "종목별 기술지표를 비교하고 과거 주가로 투자 전략을 검증하는 주식 분석 서비스입니다.",
    contributions: [
      ["분석 화면", "종목 탐색 화면과 Next.js API를 개발했습니다. 팀원이 만든 Python 분석 결과를 텍스트와 차트로 연결했습니다."],
      ["관심종목", "JWT 인증과 SQLite를 이용해 관심종목을 계정별로 저장하고 동기화했습니다."],
      ["팀 협업", "팀원별 목표와 가용 시간을 확인해 역할을 정했습니다. 매주 막힌 지점을 공유하며 기능별 작업 범위와 통합 일정을 조율했습니다."],
    ],
    outcomes: [
      ["탐색 가능한 종목", "약 2,400개"],
      ["산학실전캡스톤", "최우수상"],
    ],
    screenshots: [
      { label: "종목 분석", src: "/projects/koscom.jpeg", caption: "관심종목과 선택한 종목의 가격 차트", width: 1600, height: 953 },
    ],
    stack: [
      ["화면", ["Next.js 14", "Zustand", "Chart.js", "react-window"]],
      ["서버", ["SQLite", "JWT", "bcrypt"]],
    ],
    caseHeading: "종목 탐색과 분석 결과",
  },
  {
    id: "capstone-4k-video",
    organization: "전북대학교 · 틸론",
    period: "2024.03 – 2024.06",
    title: "WebRTC 화상회의",
    role: "화상회의 개발 · 장치 사전 점검 및 재접속 복구 구현",
    description: "여러 참가자가 영상 통화 중 화면을 공유하고 채팅할 수 있는 화상회의 서비스입니다.",
    contributions: [
      ["장치 확인", "React의 useEffect에서 getUserMedia()로 카메라 미리보기를 연결하고 장치를 바꿀 때 이전 영상 트랙을 종료했습니다. Web Audio API로 마이크 입력 크기를 표시했습니다."],
      ["회의 연결", "OpenVidu의 publish()와 subscribe()로 영상과 음성을 주고받았습니다. 스트림이 추가되거나 사라지면 React 상태를 갱신해 참가자별 영상을 표시했습니다."],
    ],
    outcomes: [
      ["프론트엔드 커밋 작성", "70건 / 71건", "병합 커밋 제외"],
      ["틸론 현장실습 연계", "8주"],
    ],
    stack: [
      ["화면", ["React 18", "TypeScript"]],
      ["미디어", ["OpenVidu", "WebRTC", "Web Audio API"]],
    ],
  },
];
