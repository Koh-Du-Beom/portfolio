export interface ProjectCase {
  id?: string;
  title: string;
  problem: string;
  change: string;
  result: string;
  visual: "compare" | "screen" | "storage";
  before?: string;
  after?: string;
}

export const troubleshooting: Record<string, ProjectCase[]> = {
  "dpre-front": [
    {
      id: "r2", title: "Cloudflare R2로 스토리지 이전",
      problem: "분석 서버가 원본을 읽을 때와 3D 뷰어가 결과를 가져올 때마다 외부 전송 비용이 들었습니다.",
      change: "같은 예상 트래픽으로 NCP와 R2를 비교했습니다. R2로 이전하고 파일 해시와 3D 뷰어 동작을 확인했습니다.",
      result: "월 저장·전송 비용을 약 100만 원에서 40만 원으로 추산했습니다. 같은 트래픽 기준으로 약 60% 줄어드는 셈입니다.",
      visual: "storage",
    },
    {
      id: "images", title: "롤백 뒤에 남는 이미지",
      problem: "DB가 이전 상태로 돌아가도 저장소에 복사한 새 파일은 남았습니다.",
      change: "실패하면 새 파일을 정리합니다. 기존 파일은 커밋 성공 후에만 삭제하도록 순서를 바꿨습니다.",
      result: "교체에 실패해도 기존 이미지를 유지합니다. 삭제 실패는 기록해 재시도합니다.",
      visual: "compare", before: "파일 불일치", after: "원본 유지",
    },
    {
      title: "분석이 끝나면 어떤 파일을 지울까",
      problem: "분석 도중에만 필요한 파일이 원본과 함께 쌓였습니다.",
      change: "분석 담당자와 재처리에 필요한 파일을 확인하고 원본·중간물·뷰어 결과를 별도 버킷에 저장했습니다.",
      result: "변환이 끝난 중간물만 자동으로 정리하고 재분석용 원본과 화면에 보여 줄 결과는 유지합니다.",
      visual: "compare", before: "한 저장소", after: "버킷 3개",
    },
    {
      title: "오래 걸리는 GPU 분석",
      problem: "분석이 끝날 때까지 사용자가 화면을 열어 두고 기다려야 했습니다.",
      change: "접수와 결과 알림을 분리했습니다. 후속 분석에 필요한 LAS만 주기적으로 조회했습니다.",
      result: "화면을 닫아도 완료 또는 실패를 메일로 확인할 수 있습니다.",
      visual: "compare", before: "화면 대기", after: "결과 메일",
    },
  ],
  "korea-slope": [
    {
      title: "같은 지출이 두 번 잡힌 이유",
      problem: "품의와 결의 금액을 모두 더하면 한 건의 지출이 중복 집계됩니다.",
      change: "백엔드 담당자와 기준을 맞춰 최종 승인된 결의만 집행액에 반영했습니다.",
      result: "이미 결의와 연결된 품의는 다음 결의서에서 다시 선택할 수 없습니다.",
      visual: "screen",
    },
    {
      id: "budget", title: "운영비를 추가할 때 나눈 작업",
      problem: "협회 운영비는 사업을 지정하지 않고 집행합니다. 결재 문서와 관리자 화면에서 같은 분류 기준을 적용해야 했습니다.",
      change: "정책과 API 명세를 기준으로 Claude Code에 예산 API 연동, 결재 화면, 관리자 화면 수정을 나눠 맡겼습니다.",
      result: "생성된 코드를 검토하고 통합 오류를 수정한 뒤, 운영비를 고르면 사업비가 섞이지 않는지 확인했습니다.",
      visual: "compare", before: "작업 3개", after: "통합 검수",
    },
    {
      title: "내 결재는 끝났는데",
      problem: "내가 승인한 뒤에도 다른 결재자가 문서를 반려할 수 있습니다.",
      change: "결재 순서에 따라 내 차례와 문서 전체의 상태를 따로 조회하게 했습니다.",
      result: "수신함에서 내가 처리할 문서와 이미 참여한 문서를 구분해 볼 수 있습니다.",
      visual: "compare", before: "내 승인", after: "최종 상태",
    },
  ],
  onprem: [
    {
      id: "proxy", title: "프록시를 거치면 403",
      problem: "직접 열리던 파일이 nginx를 거치면 MinIO에서 서명 불일치로 거절됐습니다.",
      change: "두 요청의 Host 차이를 찾아 프록시가 전달하는 값을 URL 발급 때 사용한 값에 맞췄습니다.",
      result: "웹 화면과 Python 분석 엔진 양쪽에서 파일 전송을 확인했습니다.",
      visual: "compare", before: "403", after: "전송 성공",
    },
  ],
  "news-insight-agent": [
    {
      id: "radar", title: "같은 분석을 동시에 요청하면",
      problem: "여러 사용자가 같은 기업과 기간을 선택하면 중복 실행을 막아야 합니다.",
      change: "실행을 등록할 때만 기업 행을 잠그고 같은 기간에 진행 중인 분석의 ID를 공유했습니다.",
      result: "화면을 새로고침해도 진행 상황이 이어지고 완료 이력은 한 건만 남았습니다.",
      visual: "screen",
    },
    {
      id: "queries", title: "기업 100곳에 쿼리 200회",
      problem: "기업 한 곳마다 참여사업과 식별자를 따로 조회해서 기업 목록이 길어질수록 쿼리가 늘었습니다.",
      change: "한 페이지의 기업 ID를 모아 QueryDSL의 IN 조건으로 일괄 조회하고 기업별로 묶었습니다.",
      result: "로컬 관리자 목록에서 연관 SQL은 2회로, 응답 시간 P95는 21.4ms에서 6.8ms로 줄었습니다. 전후 각 1,000회 측정했습니다.",
      visual: "compare", before: "200회", after: "2회",
    },
    {
      id: "safari", title: "실제 Safari에서만 잘리던 화면",
      problem: "Playwright WebKit에서는 정상인 미리보기가 실제 Safari에서는 35.74배로 확대됐습니다.",
      change: "컨테이너 너비를 먼저 계산하도록 순서를 바꿔 배율을 0.73배로 바로잡았습니다.",
      result: "브라우저 엔진 3종과 화면 너비 4종에서 레이아웃 검사 540회를 통과하고 실제 Safari에서도 45개 시나리오를 확인했습니다.",
      visual: "compare", before: "35.74배", after: "0.73배",
    },
    {
      title: "CSV 등록 중 27초 대기",
      problem: "일괄 등록 중 Hibernate가 기존 이력까지 반복 갱신해 단건 등록이 기다려야 했습니다.",
      change: "이력 엔티티를 불변으로 지정해 CSV 250행을 넣을 때 이력 갱신을 124,751회에서 0회로 줄였습니다.",
      result: "로컬 DB에서 동시 단건 등록이 0.543초로 줄었고, 1,000번째 행 중복 시 전체 롤백도 확인했습니다.",
      visual: "compare", before: "27.263초", after: "0.543초",
    },
    {
      title: "목록과 건수가 따로 찾던 기사",
      problem: "뉴스 검색에서 결과 건수와 목록을 구할 때 각각 같은 조건의 사건을 찾았습니다.",
      change: "한 번 찾은 사건을 건수와 목록에서 함께 사용하게 바꿨습니다.",
      result: "기사 약 400만 건을 저장한 로컬 DB에서 90일 검색으로 전후를 비교했습니다.",
      visual: "compare", before: "각각 검색", after: "결과 재사용",
    },
  ],
  skala: [
    {
      id: "conditions", title: "예산만 바꾸고 싶다면",
      problem: "상담 중 예산을 낮춰도 앞서 말한 시술, 지역, 언어는 유지돼야 합니다.",
      change: "조건 하나만 바꾸는 시나리오를 설계하고 검색에 실제 반영된 값과 대조했습니다.",
      result: "턱 보톡스·강남·중국어 조건이 유지되고 예산만 20만 원으로 바뀌는 것을 확인했습니다.",
      visual: "compare", before: "30만 원", after: "20만 원",
    },
    {
      id: "latency", title: "답변이 끝나는 시점",
      problem: "API 요청이 접수된 시간만 보면 고객이 얼마나 기다렸는지 알기 어려웠습니다.",
      change: "같은 중국어 질문으로 답변 완료 시간을 재고 답변 원문과 오류, 검증 조건을 함께 기록했습니다.",
      result: "팀이 개선한 전후의 응답 완료 시간 중앙값을 비교했습니다.",
      visual: "compare", before: "요청 접수", after: "답변 완료",
    },
    {
      id: "evaluation", title: "상담 답변을 어떻게 비교할까",
      problem: "같은 질문에도 답변이 달라져 한 번의 응답만으로는 변경 전후를 비교하기 어려웠습니다.",
      change: "질문 20개를 변경 전후에 각각 세 번씩 보내고, Codex로 답변을 하나씩 평가했습니다.",
      result: "답변 120건의 판정과 근거를 정리해 같은 질문에 대한 결과를 회차별로 비교할 수 있게 했습니다.",
      visual: "compare", before: "질문 20개", after: "답변 120건",
    },
  ],
  capstone: [
    {
      id: "virtual-list", title: "종목 목록이 무거워진 이유",
      problem: "약 2,400개 종목의 기술지표를 한꺼번에 그리면 목록을 탐색할 때 부담이 커집니다.",
      change: "react-window를 적용해 화면에 보이는 행만 렌더링했습니다.",
      result: "종목 목록을 한 화면에서 스크롤하며 살펴볼 수 있습니다.",
      visual: "compare", before: "전체 목록", after: "보이는 행",
    },
  ],
  "capstone-4k-video": [
    {
      id: "microphone", title: "입장 후에야 알게 된 음소거",
      problem: "회의에 참여한 뒤에 카메라나 마이크 문제를 발견하곤 했습니다.",
      change: "입장 화면에 카메라 확인과 Web Audio API 기반 마이크 점검을 넣었습니다.",
      result: "회의를 시작하기 전에 장치 입력을 확인할 수 있습니다.",
      visual: "compare", before: "회의 중", after: "입장 전",
    },
  ],
};
