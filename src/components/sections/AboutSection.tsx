"use client";

import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiAward, FiBookOpen, FiCheckCircle } from "react-icons/fi";
import { openProject } from "@/components/ui/ProjectViewer";
import ContactSection from "./ContactSection";
import styles from "./AboutSection.module.css";

export default function AboutSection() {
  return (
    <section className={styles.profile} aria-labelledby="profile-name">
      <div className={styles.identity}>
        <div className={styles.person}>
          <div className={styles.portrait}>
            <Image src="/profile.jpeg" width={413} height={531} alt="고두범 프로필 사진" />
          </div>
          <div>
            <h1 id="profile-name">고두범</h1>
            <p>Software Engineer</p>
          </div>
        </div>
        <ContactSection />
      </div>
      <div className={styles.story}>
        <h2>Profile</h2>
        <p>
          디프리에서 <button aria-haspopup="dialog" onClick={() => openProject("dpre-front")}>3D 현장 조사 도구</button>를 만들 때,
          조사자가 찍은 사진과 측정값이 보고서의 어느 칸에 들어가는지부터 살폈습니다.
          뷰어에 한 번 기록한 내용을 법정 조사 보고서 7종에 그대로 쓸 수 있게 했습니다.
        </p>
        <p>
          예전에는 문제를 해결한 뒤에야 팀에 설명하곤 했습니다.
          SKALA에서 <button aria-haspopup="dialog" onClick={() => openProject("skala")}>다국어 상담 서비스</button>의 PM을 맡으면서
          아직 방향을 바꿀 수 있을 때 제 고민부터 공유했습니다. 팀원들이 어디에서 막혔는지 듣고
          화면과 AI 답변을 따로 검증할 수 있게 작업 순서를 바꿨습니다.
        </p>
        <dl className={styles.credentials}>
          <div>
            <dt><FiBookOpen />학력</dt>
            <dd>전북대학교 컴퓨터공학부 졸업</dd><dd>2025.02</dd>
          </div>
          <div>
            <dt><FiAward />수상</dt>
            <dd><a href="https://swuniv.jbnu.ac.kr/festival/jbnusw?gc=893BAOF&do=view&festival_id=KJzARhxzLIL678da2f1&syear=2024&page=2&content_id=farvGV2-9K7678dddb6" target="_blank" rel="noreferrer">
              산학실전캡스톤 최우수상 <FiArrowUpRight />
            </a></dd><dd>2024</dd>
          </div>
          <div>
            <dt><FiCheckCircle />자격·어학</dt>
            <dd>정보처리기사 · SQLD · TOEIC Speaking IH (150점)</dd>
          </div>
        </dl>
        <div className={styles.more}>
          <Link href="/experience">Career <FiArrowUpRight /></Link>
          <Link href="/skills">Skills <FiArrowUpRight /></Link>
        </div>
      </div>
    </section>
  );
}
