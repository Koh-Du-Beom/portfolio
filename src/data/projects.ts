export interface Project {
  id: string;
  order: number;
  title: string;
  period: string;
  stack: string[];
  description: string;
  bullets: string[];
  metrics?: { label: string; value: string }[];
  github?: string;
  screenshots?: { src: string; caption: string; width: number; height: number }[];
  links?: { label: string; href: string }[];
}

export const projects: Project[] = [
  {
    id: "dpre-front",
    links: [{ label: "dpre.kr", href: "https://dpre.kr/" }],
    order: 1,
    title: "비탈면 유지관리 플랫폼 · dpre.kr",
    period: "2024.12 – 2026.06",
    stack: [
      "React",
      "TypeScript",
      "Three.js",
      "WebGL",
      "Point Cloud",
      "Serverless",
      "Java",
      "Spring Boot",
    ],
    description:
      "3D·GIS 프론트엔드 전담 · 현장 조사부터 보고서까지 제품화 · 서버 분석 API 연동",
    bullets: [
      "대용량 LAS 파일을 한 번에 전송하면 중간에 네트워크 오류가 발생할 때 전체 파일을 다시 올려야 하는 부담이 있었습니다. 이를 줄이기 위해 파일을 여러 파트로 나눠 전송하는 멀티파트 업로드를 구현했습니다. 일시적인 전송 오류에는 실패한 파트만 재시도하고, 완료된 파트의 ETag를 모아 최종 파일로 결합하도록 했습니다.",
      "서버의 GPU 분석이 장기간 이어져 사용자가 화면에서 완료를 기다리기 어려웠습니다. 접수 안내 후 완료·실패를 메일로 받는 방식을 제안하고, 담당자가 구현한 서버리스 분석 API를 연동하고 메일 함수를 개발·배포했습니다. 일반 변환은 접수와 알림을 분리하고, 후속 분석에 필요한 결과 LAS만 polling했습니다.",
      "여러 분석 기능을 조합하는 제품에서 기능별 책임과 의존 방향을 명확히 할 필요가 있었습니다. 디렉터리에 흩어진 API·상태·화면 코드를 기능별로 모으고, 공통 코드와 앱 구성을 분리했습니다. FSD의 책임 분리·단방향 의존성 원칙을 일부 차용해, 기능을 추가하거나 조합할 때 코드의 위치와 참조 방향을 판단할 기준을 마련했습니다.",
      "현장 조사에 필요한 측정·기록·보고서 작성을 제품 안에서 이어가기 위해 오픈소스 Potree를 확장했습니다. 측정 저장·복원, 연속거리·다중높이 측정과 CSV·GPS 데이터 표시를 구현하고, 현장 사진을 GPS 위치에 맞춰 3D 화면에 연결했습니다. 측정 결과와 사진을 7종 법정 조사 보고서 양식에 반영해 PDF로 출력하도록 했습니다.",
      "QC 사항을 한곳에 모아 관리할 창구가 없어 혼자 대응하는 과정에서 일부 항목이 누락됐고, 대응 여부도 수동으로 확인해야 했습니다. 사용자 1:1 문의와 관리자 답변 화면을 구현하고 답변 메일을 연결해 제품 안에서 의견을 남기고 답변받는 경로를 마련했습니다.",
      "API 응답과 화면에서 사용하는 데이터 구조가 타입으로 명시되지 않아, 변경 시 영향을 받는 코드를 파악하기 어려웠습니다. TypeScript로 전환하고 응답·상태·컴포넌트 입력 타입을 정의해, 타입 불일치를 실행 전에 확인하도록 했습니다.",
      "프론트엔드를 시작으로 비탈면 유지관리 플랫폼과 협회 업무 시스템의 요구사항 구체화·개발·배포·고객 운영을 담당했습니다.",
      "전화·메신저로 업무와 개선 요청이 전달돼, 어떤 요청이 진행 중이고 어디까지 반영됐는지 추적하기 어려웠습니다. GitHub Projects 도입을 제안하고 요청 등록·개발 분류·마감일·완료 확인 흐름을 보드로 구성했습니다. 비개발 구성원도 요청을 등록하고 결과를 확인할 수 있도록 PDF 사용 가이드를 제작·배포했습니다.",
    ],
    metrics: [
      { label: "역할", value: "프론트엔드 전담" },
      { label: "법정 조사 보고서", value: "7종" },
    ],
  },
  {
    id: "backend",
    order: 2,
    title: "인증·API 응답 처리 개선 · dpre.kr",
    period: "2024.12 – 2026.06",
    stack: [
      "Java 21",
      "Spring Boot 3.2",
      "JPA",
      "QueryDSL",
      "MySQL",
      "JWT",
    ],
    description:
      "다중 브라우저 로그인 지원 · 토큰 관리 개선 · API 상태 코드와 오류 응답 정리",
    bullets: [
      "하나의 계정으로 여러 브라우저에 로그인해야 하는 요구가 생겼지만, 기존에는 계정당 refresh token을 하나만 보관해 동시 로그인을 유지하기 어려웠습니다. 브라우저별 로그인 세션을 유지하도록 저장 구조를 바꾸고, refresh token은 HttpOnly 쿠키로, access token은 프론트엔드 메모리로 옮겼습니다. 토큰 갱신·만료·로그아웃 처리도 함께 정리해 다중 브라우저 로그인을 지원했습니다.",
      "API 요청 실패를 단순 오류로만 안내하면 사용자가 원인과 다음 조치를 판단하기 어려웠습니다. 오류 상황별 HTTP 상태 코드와 응답 정보를 정리하고, 중복 요청 안내나 기존 데이터 복원 등 원인에 맞는 후속 처리를 화면에 연결했습니다.",
      "외주 범위와 완료 기준이 구두로 흩어져 있어, 어디까지 구현해야 하고 무엇을 확인해야 완료로 볼지 공통 기준이 부족했습니다. 인증·권한·스토리지 정책을 반영한 API 명세와 개발 일정, 연동·배포·검수 절차를 기술 과업지시서로 작성하고, 이를 기준으로 결과물을 검수·인계했습니다.",
    ],
    metrics: [
      { label: "인증 개선", value: "다중 브라우저 로그인" },
    ],
  },
  {
    id: "infra-cloud",
    order: 3,
    title: "클라우드 인프라 · CI/CD",
    period: "2024.12 – 2026.06",
    stack: [
      "Cloudflare",
      "Naver Cloud Platform",
      "GitHub Actions",
      "Docker",
    ],
    description:
      "Cloudflare·NCP 기반 배포·스토리지·서버리스 운영",
    bullets: [
      "로컬에서 tar 파일을 만들어 SCP로 전송하고 서버에서 이미지를 불러와 기동하는 수동 배포가 반복됐습니다. GitHub Actions를 직접 도입해 빌드·전송을 자동화하고, 서버의 Docker Compose 빌드·기동과 nginx 요청 분기까지 연결해 수동 배포 절차를 파이프라인으로 옮겼습니다.",
      "NCP POC에서 분석 엔진으로 원본을 전달하거나 Viewer가 결과를 조회할 때 outbound 비용이 반복되는 구조를 발견해 NCP 유지·결과 데이터 추가 분할·R2를 비교했습니다. 동일 예상 트래픽에서 NCP 월 약 100만 원, R2 약 40만 원으로 약 60%의 예상 비용 절감을 추산해 R2로 전환하고, 원본·중간물·3D 산출물의 저장 경계를 코드화했습니다.",
      "대용량 파일을 애플리케이션 서버가 직접 중계하지 않도록 NCP Cloud Functions에서 R2 단건·multipart presigned URL을 발급해 브라우저가 스토리지로 직접 전송하게 했습니다. 3D 점군 변환 결과는 Cloudflare Worker가 공개 URL 요청에 R2 객체와 구간 데이터(Range)를 응답하도록 구현해 업로드·조회 경로를 분리했습니다.",
    ],
    metrics: [
      { label: "예상 비용 절감", value: "약 60%" },
    ],
  },
  {
    id: "korea-slope",
    order: 4,
    title: "급경사지안전협회 업무 시스템 개발",
    period: "2026.01 – 2026.06",
    stack: [
      "React",
      "TypeScript",
      "Feature-Sliced Design",
      "MUI",
      "TanStack Query",
      "jsPDF",
    ],
    description:
      "전자결재 · 예산관리 · ERP · PMS의 미정 업무 규칙 구체화 및 프론트엔드 전담",
    bullets: [
      "예산 API 변경을 타입·API, 결재 폼·상세, 운영 화면으로 나누어 Claude Code 에이전트 세 개에 병렬로 위임했습니다. 변경 파일과 필드명을 지정하고, 통합 후 화면과 API 사이의 타입 불일치를 수정해 빌드를 확인했습니다.",
      "지출 요청서(품의)와 집행 확정 문서(결의)의 금액이 예산 현황에 함께 합산돼, 같은 지출이 두 번 계산될 수 있었습니다. 최종 승인된 결의만 집행액에 반영하도록 화면을 수정하고 백엔드 담당자와 집계 기준을 맞춰, 요청 금액이 중복 반영되지 않도록 했습니다.",
      "협회는 지출품의를 불러와 결의서를 작성하도록 요구했지만, 이미 처리한 품의를 구분할 기준이 없어 같은 요청을 다시 처리할 수 있었습니다. 이 위험을 제기하고 백엔드 담당자와 품의·결의의 연결 방식과 조회 기준을 구체화했습니다. 승인된 품의 중 아직 결의에 연결되지 않은 건만 선택해 작성하도록 구현해, 지출 요청과 후속 처리가 연결되는 흐름을 만들었습니다.",
      "내가 승인한 문서도 이후 결재자의 처리에 따라 진행·완료·반려 상태가 달라지므로, 내 결재 차례와 문서의 최종 상태를 구분할 필요가 있었습니다. 결재 순서별 화면 표시 기준을 정리해 백엔드 담당자에게 조회 API를 요청하고, 수신함에서 결재 대기 문서와 참여 문서의 진행 상태를 각각 확인하도록 연동했습니다.",
      "고객의 설명만으로 구현 여부를 판단하기 어려워, 협회 요구사항을 실제 화면과 대응시킨 이행도 문서와 사용자 매뉴얼을 작성했습니다. 고객의 개선 요청을 동작·입력 기준으로 구체화해 수정하고 퇴사 시점까지 운영·QA를 담당했습니다.",
    ],
    metrics: [
      { label: "역할", value: "프론트엔드 전담" },
    ],
  },
  {
    id: "onprem",
    order: 5,
    title: "규제샌드박스 폐쇄망 인프라",
    period: "2025.09 – 2026.06",
    stack: [
      "Docker",
      "nginx",
      "TLS",
      "MinIO",
      "VPN",
    ],
    description:
      "보안구역 인프라 구축 · 현장 보안심사 및 공인 품질시험 대응",
    bullets: [
      "규제샌드박스 실증에 필요한 보안·품질 검증을 위해 VPN·CC 인증 DB 암호화·OTP 2차 인증으로 폐쇄망을 구축하고 현장 보안심사 대응을 맡아 통과했습니다. 이어 ISO/IEC 25023 기반 품질시험을 주도해 KOLAS 공인시험성적서 발급까지 완료했습니다.",
      "MinIO의 presigned URL로 파일을 요청할 때 403 오류가 발생하자 직접 접근과 nginx 경유 요청을 비교했습니다. 인증서·프록시 구성을 점검·조정하고 웹과 Python 분석엔진의 파일 전송이 정상적으로 동작하는지 확인했습니다.",
      "보안구역 운영을 이어갈 수 있도록 시스템 아키텍처·네트워크 구성·포트 매핑과 VPN·인증서·방화벽 등 보안 설정을 문서화했습니다. 배포·재배포 절차까지 함께 인수인계해, 후임자가 운영 구조와 보안 정책을 파악하고 환경을 재구성할 수 있도록 정리했습니다.",
    ],
    metrics: [
      { label: "현장 보안심사", value: "통과" },
      { label: "KOLAS 공인시험성적서", value: "발급" },
    ],
  },
  {
    id: "homepage",
    order: 6,
    title: "회사 공식 홈페이지 · dpre.co.kr",
    period: "2024.12 – 2026.06",
    stack: [
      "Next.js 15",
      "React 19",
      "GeoJSON",
      "Zustand",
    ],
    description:
      "회사 정보 정리부터 기획·디자인·개발·검수·배포까지 전담 · 사업 소개와 문의 채널 구축",
    bullets: [
      "‘회사 홈페이지를 만들어 달라’는 요청에서 출발해, IR 자료와 기존 사업 자료를 분석하며 회사가 어떤 문제를 해결하고 어떤 서비스를 제공하는지 정리했습니다. 이를 바탕으로 회사 소개·서비스·실적을 전달할 콘텐츠와 화면을 기획하고, 디자인·개발·검수·배포까지 맡아 공식 홈페이지로 완성했습니다.",
      "고객이 검색을 통해 회사를 찾고 사업 내용을 확인할 수 있도록, 검색 결과에 표시되는 제목·설명을 정비하고 검색엔진 사이트 인증 등 기본 SEO를 적용해 회사의 검색 노출을 개선했습니다. 서비스와 실적을 살펴본 뒤 문의까지 이어질 수 있도록 홈페이지 안에 문의 창구도 마련했습니다.",
    ],
    metrics: [
      { label: "기획·디자인·개발·배포", value: "전담" },
    ],
  },
  {
    id: "capstone",
    order: 7,
    title: "코스콤 연계 데이터 기반 주식투자 포트폴리오",
    period: "2024.09 – 2024.12",
    stack: [
      "Next.js 14",
      "Zustand",
      "Chart.js",
      "react-window",
      "SQLite",
      "JWT",
      "bcrypt",
    ],
    description:
      "산학실전캡스톤 · 프론트엔드·백엔드 구현 · Python 분석 결과 연동",
    bullets: [
      "프론트엔드와 Next.js API·JWT 인증·관심종목 저장을 구현하고 분석 결과를 화면에 연결했습니다. 팀원들은 Python 기반 RAG 시스템 개발, Figma 화면 기획·디자인과 프론트엔드 일부 구현, 프로젝트 문서 작업을 맡았습니다.",
      "이전 캡스톤에서 팀원의 참여 조건을 충분히 살피지 못했던 경험을 바탕으로, 각자의 목표와 가용 시간을 확인하고 역할·일정을 함께 정했습니다. 매주 회의에서 진행 상황과 막힌 지점을 공유하고 작업 범위와 통합 시점을 조율했습니다. 팀원들과 자연어 분석·그래프 시각화·백테스팅을 갖춘 서비스를 완성해 산학실전캡스톤 최우수상을 받았습니다.",
      "팀원이 개발한 Python 분석 결과가 일반 문자열 또는 차트용 JSON과 함께 반환돼 화면에서 일관되게 다루기 어려웠습니다. Next.js API에서 실행 결과를 수신하고 문자열·JSON을 분기·검증한 뒤 Chart.js로 연결해 자연어 분석 결과를 텍스트와 그래프로 확인할 수 있게 했습니다.",
      "약 2,400개 종목의 기술지표를 한 번에 DOM에 렌더링하면 목록 탐색 비용이 커져, react-window로 보이는 행만 렌더링해 대규모 테이블을 한 화면에서 탐색할 수 있게 했습니다.",
      "관심종목을 사용자별로 저장하기 위해 Next.js Route Handlers·SQLite에 bcrypt 비밀번호 해싱과 HttpOnly 쿠키 기반 JWT 인증을 구현해 계정별 관심종목 저장·동기화까지 연결했습니다.",
    ],
    metrics: [
      { label: "산학실전캡스톤", value: "최우수상" },
      { label: "종목 목록", value: "약 2,400개" },
    ],
  },
  {
    id: "capstone-4k-video",
    order: 8,
    title: "틸론 산학 WebRTC 프로젝트",
    period: "2024.03 – 2024.06",
    stack: [
      "React 18",
      "TypeScript",
      "OpenVidu",
    ],
    description:
      "산학실전캡스톤의 WebRTC 과제를 바탕으로 틸론의 8주 학부 계절제 현장실습까지 연계",
    bullets: [
      "회의 입장 후에야 카메라·마이크 문제를 발견하는 상황을 줄이기 위해 Web Audio API 기반 장치 사전 점검을 구현하고, OpenVidu의 다자간 영상·음성·화면 공유·실시간 채팅까지 하나의 회의 흐름으로 연결했습니다.",
      "재접속 시 인증과 회의 맥락이 끊기는 문제를 해결하기 위해 Axios interceptor의 JWT 자동 주입·만료 검증과 연결 정보 영속화를 구현해 인증과 회의 정보를 복구할 수 있게 했습니다.",
    ],
  },
  {
    id: "tilon-internship",
    order: 9,
    title: "틸론 연계 현장실습",
    period: "2024.06 – 2024.08",
    stack: [
      "VDI",
      "Active Directory",
    ],
    description:
      "산학실전캡스톤의 WebRTC 과제를 바탕으로 틸론의 8주 학부 계절제 현장실습까지 연계",
    bullets: [
      "캡스톤 이후 연계된 틸론의 8주 계절제 현장실습에서 Dstation 9.0과 Active Directory를 연결하는 과정의 네트워크·라이선스·레지스트리 장애를 원인별로 진단·정상화하고, WebRTC 제품 개발 경험을 VDI 인프라 운영으로 확장했습니다.",
    ],
    metrics: [
      { label: "계절제 현장실습", value: "8주" },
    ],
  },
  {
    id: "skala",
    order: 10,
    title: "SKALA · 피부과·성형외과 다국어 상담 서비스",
    period: "2026.07.14 – 현재",
    stack: ["Loki", "Alloy", "Prometheus", "Grafana"],
    description:
      "SK AI Leader Academy 교육 프로젝트 · 외국인 고객 대상 · PM · 서비스 설계 및 AI Agent 검증",
    bullets: [
      "기존 병원 탐색·상담·예약 서비스를 예약 이후 안내와 후기까지 확장하는 과정에서, 사용자 여정과 기능별 동작·예외 상황을 정리했습니다. 이를 사용자 시나리오·인수조건과 연결해 서비스 설계서를 작성하고, 팀이 구현할 범위와 완료 여부를 판단할 기준을 구체화했습니다. 최종 검증 결과서에서는 구현 기능 31개 ID를 실제 확인 결과에, 기획 단계의 직원 지원 4개 ID를 인수조건에 연결했습니다.",
      "AI Agent 개선 전후의 응답 시간과 실제 답변을 비교하고 검증 결과서를 작성했습니다. 응답이 빨라져도 검색 조건이 누락되거나 결과 대신 재질문이 반환되는 사례를 확인해, 속도 개선과 기능 성공 여부를 구분했습니다. 측정 조건·응답 원문·판정 근거를 함께 정리해 개선 효과와 남은 문제를 확인할 수 있도록 했습니다.",
      "서비스별 실행 기록과 AI Agent 측정 결과를 함께 확인하기 위해 Loki·Alloy 로그 수집과 Prometheus·Grafana 대시보드를 도입했습니다. 로컬 검증 환경에서 9개 서비스의 로그와 시나리오별 응답 시간을 조회할 수 있게 했습니다.",
    ],
    metrics: [
      { label: "역할", value: "PM · 설계·검증" },
      { label: "로컬 로그 조회", value: "9개 서비스" },
    ],
  },
  {
    id: "news-insight-agent",
    order: 11,
    title: "News Insight Agent · SKTCH",
    period: "2026.11 · SKALA 팀 프로젝트",
    metrics: [
      { label: "담당", value: "화면 설계 · 풀스택 개발" },
      { label: "변화 비교 기준", value: "직전 4주 평균" },
    ],
    screenshots: [
      { src: "/projects/sktch/weekly-briefing.png", caption: "주간 브리핑 전체 화면 · 핵심 이슈, 주목할 기업과 변화, 근거 기사", width: 2400, height: 2186 },
      { src: "/projects/sktch/company-insight.png", caption: "기업 분석 · 리프그리드의 기간별 사건 연표와 근거", width: 2200, height: 1320 },
    ],
    links: [
      { label: "샘플 데이터 데모", href: "https://news-insight.dubeom.com/service" },
      { label: "Figma 화면 설계", href: "https://www.figma.com/design/RYCECXWZdcxYlBwrKdteJu/SKTCH?node-id=0-1" },
    ],
    stack: ["Next.js", "TypeScript", "Spring Boot", "PostgreSQL", "OpenAPI"],
    description:
      "같은 소식을 다룬 기사를 기업별 사건으로 묶어 이번 주에 주목할 변화와 근거 기사를 보여주는 서비스",
    bullets: [
      "주간 브리핑의 집계·발행 API와 회원 화면을 구현했습니다. 여러 매체의 후속 보도가 기업의 변화로 중복 집계되지 않도록 고유 사건 수를 세고 직전 4주 평균과 비교했습니다. 수집 완료 이력이 부족하면 증가 판정을 보류합니다.",
      "서버는 주간 수치와 분류를 계산하고 AI는 선정된 사건의 헤드라인과 이슈를 작성합니다. 발행 시 근거 기사와 집계 자료를 대조하고, 지난 발행본에서 당시의 판단 근거를 다시 확인할 수 있도록 저장했습니다.",
      "Company Intelligence에서 연간 종합 분석과 3·6·12개월 사건 연표가 다른 질문에 답한다는 점을 Figma에 반영했습니다. 분석 기준일을 따로 표시하고 월별 근거를 펼친 상태와 모바일 읽기 순서를 설계한 뒤, 같은 데이터로 구현 화면을 대조했습니다.",
      "뉴스 적재 API에서 기사와 기업별 사건, AI 평가를 한 트랜잭션으로 저장했습니다. 평가 저장에 실패하면 해당 요청에서 추가한 기사와 사건도 함께 롤백됩니다.",
      "밋업 상세 화면에서 회의록의 AI 요약 상태를 표시하고, 완료되면 요약문과 주요 논의 사항을 보여줍니다. 협업 Radar는 기업별 AI 판정과 근거를 실행별로 저장했습니다. 분석 중에는 작업 상태를 주기적으로 조회해 진행 단계를 보여주는 화면을 다듬고 있습니다.",
    ],
  },
];

export const timeline = [
  { date: "2024.03", label: "캡스톤 (틸론)", projectId: "capstone-4k-video" },
  { date: "2024.06", label: "틸론 현장실습", projectId: "tilon-internship" },
  { date: "2024.09", label: "캡스톤 (코스콤)", projectId: "capstone" },
  { date: "2024.12", label: "DPRE 합류", projectId: "dpre-front" },
  { date: "2025.02", label: "유지관리 플랫폼 FE", projectId: "dpre-front" },
  { date: "2025.02", label: "인증·API 응답 처리 개선", projectId: "backend" },
  { date: "2025.02", label: "회사 홈페이지", projectId: "homepage" },
  { date: "2025.02", label: "서비스 인프라", projectId: "infra-cloud" },
  { date: "2025.09", label: "규제샌드박스 폐쇄망 인프라", projectId: "onprem" },
  { date: "2026.01", label: "협회 업무 시스템", projectId: "korea-slope" },
];
