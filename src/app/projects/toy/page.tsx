import Link from "next/link";
import { FiArrowLeft, FiArrowUpRight, FiGithub } from "react-icons/fi";
import { SiDiscord } from "react-icons/si";
import HeroSection from "@/components/sections/HeroSection";
import shell from "@/components/sections/Explorer.module.css";
import { createPageMetadata } from "@/lib/site";
import styles from "./page.module.css";

export const metadata = createPageMetadata(
  "Toy Projects",
  "친구들의 디스코드 서버에서 운영한 WAW Discord Bot의 게임 알림과 대화 요약 기능을 소개합니다.",
  "/projects/toy",
);

const repository = "https://github.com/Koh-Du-Beom/waw-discord-bot";

export default function ToyProjectsPage() {
  return (
    <div className={shell.page}>
      <HeroSection />
      <main className={styles.toys}>
        <div className={styles.heading}>
          <h1>Toy Projects</h1>
          <Link href="/projects"><FiArrowLeft aria-hidden /> Projects</Link>
        </div>
        <article className={styles.project} aria-labelledby="waw">
          <header>
            <SiDiscord aria-hidden />
            <div>
              <h2 id="waw">WAW Discord Bot</h2>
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
