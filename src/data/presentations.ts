export interface Presentation {
  name: string;
  topic: string;
  color: string;
  headline: string;
  process: string;
  steps: [string, string][];
  result: string;
  value: number;
  unit: string;
  note: string;
  comparison?: [string, string, number];
}

export const presentations: Record<string, Presentation> = {
  "dpre-front": {
    name: "dpre.kr", topic: "비탈면 유지관리 플랫폼", color: "#79c4ff",
    headline: "현장 조사자가 3D 지형에서 거리를 재고, 촬영 사진과 측정값을 그대로 보고서에 담을 수 있게 했습니다.",
    process: "연속 거리 측정",
    steps: [
      ["시작점", "현장 조사 구간의 시작점을 지정합니다."],
      ["경유점", "다음 지점을 찍으면 두 점 사이의 거리가 표시됩니다."],
      ["끝점", "구간별 거리를 더하고 측정 경로를 저장합니다."],
    ],
    result: "법정 조사 보고서", value: 7, unit: "종",
    note: "저장한 측정값과 사진을 양식에 맞춰 PDF로 출력합니다.",
  },
  "korea-slope": {
    name: "한국급경사지안전협회", topic: "전자결재·예산 관리", color: "#61f0d4",
    headline: "품의와 결의에 같은 금액이 적혀도 지출은 한 번만 잡혀야 합니다.",
    process: "집행액 반영 기준",
    steps: [
      ["품의 승인", "승인된 품의를 불러와 지출결의서를 작성합니다."],
      ["결의 상신", "결재가 끝날 때까지 집행액은 그대로입니다."],
      ["최종 승인", "최종 승인된 결의 금액만 집행액에 합산합니다."],
    ],
    result: "운영비 항목 추가", value: 20, unit: "분",
    note: "API와 화면 수정을 나눠 맡기고 통합 검수까지 걸린 시간입니다. 유사 작업과 비교한 한 번의 사례입니다.",
    comparison: ["유사 작업  약 1시간", "이번 작업  약 20분", 1 / 3],
  },
  onprem: {
    name: "폐쇄망 실증", topic: "규제샌드박스 폐쇄망 실증", color: "#9ceabe",
    headline: "공개제한 공간정보를 저장하고 분석할 수 있도록 별도 내부망을 구성했습니다.",
    process: "현장 보안심사",
    steps: [
      ["내부망", "공간정보 저장과 분석 환경을 분리했습니다."],
      ["접근 통제", "외부 업체와 DB 암호화, 접근 통제, 2차 인증을 적용했습니다."],
      ["현장 심사", "현장 보안감사 지적 사항을 조치하고 보안심사를 통과했습니다."],
    ],
    result: "공인시험 대응 항목", value: 11, unit: "개",
    note: "보안과 파일 전송 정확성 시험을 거쳐 KOLAS 공인시험성적서를 발급받았습니다.",
  },
  "news-insight-agent": {
    name: "SKTCH", topic: "SKTCH · News Insight Agent", color: "#ba9bff",
    headline: "SKT Startup Lab이 협업 후보를 검토할 수 있도록 기업 뉴스와 미팅 이력을 연결했습니다.",
    process: "기업 분석",
    steps: [
      ["협업 Radar", "같은 기업과 기간의 분석을 함께 보고, 뉴스와 미팅 기록에서 판단 근거를 확인합니다."],
      ["사건 연표", "최근 3개월의 사건을 기업별로 모으고 월별 근거를 펼쳐 볼 수 있게 했습니다."],
      ["주간 브리핑", "AI 엔지니어의 분석 결과를 연결하고 지난 발행본과 이슈별 근거 기사를 볼 수 있게 했습니다."],
    ],
    result: "뉴스 검색 시간 단축", value: 96, unit: "%",
    note: "기사 약 400만 건의 로컬 DB에서 90일을 검색해 결과 20건을 받기까지 걸린 시간을 전후 각 3회 측정한 중앙값입니다.",
    comparison: ["9.543초", "0.377초", .377 / 9.543],
  },
  skala: {
    name: "다국어 상담", topic: "피부과·성형외과 다국어 상담", color: "#ffa4d7",
    headline: "예약 뒤의 안내와 후기까지, 외국인 고객의 상담 과정을 설계하고 검증했습니다.",
    process: "상담 서비스 검증",
    steps: [
      ["시나리오", "사용자 여정과 기능별 예외를 인수 조건에 연결했습니다."],
      ["연동", "예시 응답으로 화면과 서버를 먼저 연결해 AI 개선을 함께 진행했습니다."],
      ["검증", "구현 기능 31개의 확인 결과와 중국어 답변 원문, 오류를 기록했습니다."],
    ],
    result: "중국어 응답 시간 단축", value: 70, unit: "%",
    note: "팀이 개선한 전후로 같은 중국어 확인 질문을 보내 응답 완료 시간의 중앙값을 비교했습니다.",
    comparison: ["14.7초", "4.4초", 4.4 / 14.7],
  },
  capstone: {
    name: "코스콤", topic: "주식투자 포트폴리오", color: "#f4ce70",
    headline: "수천 개 종목의 기술지표를 한 화면에서 훑고 관심종목을 저장합니다.",
    process: "종목 탐색",
    steps: [
      ["목록", "스크롤할 때 화면에 보이는 행만 그리도록 했습니다."],
      ["분석", "팀이 만든 분석 결과를 종목 화면에 연결했습니다."],
      ["관심종목", "계정별로 관심종목을 저장하고 동기화했습니다."],
    ],
    result: "탐색 가능한 종목", value: 2400, unit: "개",
    note: "코스콤 연계 산학실전캡스톤에서 최우수상을 받았습니다.",
  },
  "capstone-4k-video": {
    name: "WebRTC", topic: "WebRTC 화상회의", color: "#44def2",
    headline: "회의에 들어가기 전에 카메라와 마이크가 작동하는지 확인합니다.",
    process: "회의 입장",
    steps: [
      ["장치 점검", "Web Audio API로 마이크 입력을 미리 확인할 수 있게 했습니다."],
      ["화상회의", "OpenVidu로 다자간 영상과 음성을 연결했습니다."],
      ["화면 공유", "발표 화면을 공유하면서 실시간 채팅을 쓸 수 있게 했습니다."],
    ],
    result: "틸론 연계 현장실습", value: 8, unit: "주",
    note: "화상회의 프로젝트를 마친 뒤 틸론 현장실습에서 가상 데스크톱 운영을 경험했습니다.",
  },
};
