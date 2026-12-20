// The order around the planet also determines keyboard navigation.
export const pins = [
  {
    id: "dpre-front", latitude: -5, logo: "dpre.webp",
    title: "비탈면 유지관리 플랫폼",
  },
  {
    id: "korea-slope", latitude: 26, logo: "kslope.png",
    title: "협회 업무시스템",
  },
  {
    id: "onprem", latitude: -24, logo: "dpre.webp",
    title: "완주군 폐쇄망 실증",
  },
  {
    id: "news-insight-agent", latitude: 17, logo: "sktch.svg",
    title: "SKTCH · 기업 뉴스 분석",
  },
  {
    id: "skala", latitude: -21, logo: "yeoshin.svg",
    title: "여신 · 다국어 병원 상담",
  },
  {
    id: "capstone", latitude: 24, logo: "superfantastic.png",
    title: "SuperFantastic · 주식 분석",
  },
  {
    id: "capstone-4k-video", latitude: -27, logo: "tilon.png",
    title: "WebRTC 화상회의",
  },
];

export const step = Math.PI * 2 / pins.length;
export const latitude = (i: number) => pins[i].latitude * Math.PI / 180;
export const wrap = (i: number) => (i % pins.length + pins.length) % pins.length;
