import Image from "next/image";
import Link from "next/link";
import { FiArrowLeft, FiArrowUpRight, FiChevronDown, FiGithub } from "react-icons/fi";
import { SiDiscord } from "react-icons/si";
import HeroSection from "@/components/sections/HeroSection";
import shell from "@/components/sections/Explorer.module.css";
import { Gallery } from "@/components/ui/ProjectModal";
import { createPageMetadata } from "@/lib/site";
import styles from "./page.module.css";

export const metadata = createPageMetadata(
  "Toy Projects · 야르럭 RAG와 WAW Discord Bot",
  "SKALA 개인 실습으로 진행한 야르럭의 항공 수하물 규정 RAG와 친구들의 서버에서 운영한 WAW Discord Bot을 소개합니다.",
  "/projects/toy",
);

const repository = "https://github.com/Koh-Du-Beom/waw-discord-bot";
const yarrlug = {
  id: "yarrlug",
  screenshots: [
    { label: "시작 화면", src: "/projects/yarrlug-home.jpg", width: 1100, height: 710, caption: "야르럭 프로토타입의 여행 준비 시작 화면" },
    { label: "내 여행", src: "/projects/yarrlug-overview.jpg", width: 1152, height: 920, caption: "여행별 준비 현황과 짐 점검 메뉴" },
    { label: "짐 사진 등록", src: "/projects/yarrlug-upload.png", width: 1160, height: 760, caption: "짐을 점검할 사진을 선택하거나 촬영하는 화면" },
    { label: "물품 확인", src: "/projects/yarrlug-item.png", width: 734, height: 486, caption: "선크림 150mL를 기내 휴대 물품으로 입력한 화면" },
    { label: "안내 예시", src: "/projects/yarrlug-rule.png", width: 734, height: 351, caption: "프로토타입에서 시연한 기내·위탁 수하물 안내 예시" },
  ],
};

export default function ToyProjectsPage() {
  return (
    <div className={shell.page}>
      <HeroSection />
      <main className={styles.toys}>
        <div className={styles.heading}>
          <h1>Toy Projects</h1>
          <Link href="/projects"><FiArrowLeft aria-hidden /> Projects</Link>
        </div>
        <article id={yarrlug.id} className={`${styles.project} ${styles.yarrlug}`} aria-labelledby="yarrlug-title">
          <header>
            <Image src="/logos/yarrlug.png" alt="" width={68} height={57} />
            <div>
              <h2 id="yarrlug-title">야르럭 · AI 여행 준비 도우미</h2>
              <p>SKALA 개인 실습 · Python · LangChain · FAISS</p>
            </div>
          </header>
          <p>
            미니 프로젝트로 여행 준비물을 점검하는 프로토타입을 만들었습니다.
            이후 수하물 규정 안내를 별도 RAG 실습으로 구현했습니다.
          </p>
          <p>
            인천공항·대한항공·IATA의 안내를 12개 조항으로 정리했습니다.
            FAISS로 찾은 조항 3개와 물품 정보를 모델에 보내 기내·위탁 가능 여부와 출처를 받았습니다.
          </p>
          <div className={styles.preview}>
            <Gallery project={yarrlug} />
          </div>
          <details className={styles.case}>
            <summary>
              <span>트러블슈팅</span>
              <strong>국내선 규정을 찾고도 왜 ‘추가 확인’이 나왔을까?</strong>
              <FiChevronDown aria-hidden />
            </summary>
            <dl>
              <dt>원인 추적</dt>
              <dd>
                국내선에 선크림 150mL를 가져가도 되는지 물었습니다.
                유사도 검색에서 국제선 규정이 1위, 국내선 규정이 2위였습니다.
                모델이 두 규정을 함께 인용해 출처 검사에서 판정을 보류했습니다.
              </dd>
              <dt>검색 개선</dt>
              <dd>
                항공사·노선·출발 공항·날짜에 맞는 조항만 모델에 전달하도록 필터를 적용했습니다.
                국내선 규정이 1위로 올라왔지만 모델은 ‘기내 반입 불가’로 답했습니다.
              </dd>
              <dt>판정 검증</dt>
              <dd>
                두 검색 방식에 같은 검증 코드를 적용했습니다.
                필터를 적용한 쪽은 출처 검사를 통과했고, 국내선 조항의 용량 조건을 다시 확인해 ‘기내 유지’로 판정을 바로잡았습니다.
              </dd>
            </dl>
            <p className={styles.result}>
              같은 10문항에서 기대값과 일치한 최종 판정
              <strong>유사도 검색 9건 → 조건 필터 적용 10건</strong>
            </p>
          </details>
        </article>
        <article id="waw" className={styles.project} aria-labelledby="waw-title">
          <header>
            <SiDiscord aria-hidden />
            <div>
              <h2 id="waw-title">WAW Discord Bot</h2>
              <p>개인 프로젝트 · 2026.08 운영 종료</p>
            </div>
          </header>
          <p>
            친구들끼리 화면 공유 없이 혼자 랭크 게임을 하는 걸 ‘몰랭’이라고 불렀습니다.
            리그 오브 레전드 경기 정보와 화면 공유 상태를 비교해 몰랭을 알려 주는 봇을 만들어 디스코드 서버에서 운영했습니다.
          </p>
          <p>관리자는 잘못된 기록을 정정하고, 참여자는 명령어로 놓친 대화를 요약할 수 있었습니다.</p>
          <a href={repository} target="_blank" rel="noreferrer">
            <FiGithub aria-hidden /> GitHub <FiArrowUpRight aria-hidden />
          </a>
        </article>
      </main>
    </div>
  );
}
