"use client";

import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiAward } from "react-icons/fi";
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
        <h3>비즈니스의 요구를 구체화하고, 제품으로 실현합니다.</h3>
        <ul>
          <li>현장 비탈면 촬영부터 3D 분석·측정, 국토교통부·산림청·행정안전부 법정 조사 보고서 작성까지 이어지는 업무 흐름을 디지털 플랫폼으로 구현했습니다.</li>
          <li>고객 및 현장 실무자의 요구사항을 화면·기능·API 명세로 구체화하고, 개발·검수 과정에 반영했습니다.</li>
        </ul>
        <h3>Zero-base에서 시작해, 운영 가능한 플랫폼을 만들어왔습니다.</h3>
        <ul>
          <li>비탈면 유지관리 플랫폼 <button aria-haspopup="dialog" onClick={() => openProject("dpre-front")}>dpre.kr</button>의 프론트엔드를 전담하고 백엔드 API 개발부터 인프라 구축·배포·운영까지 맡았습니다.</li>
          <li>대용량 파일 전송 중단과 이미지 처리 실패에 대비한 복구 기능을 구현하고 스토리지 이전으로 예상 비용을 낮췄습니다.</li>
        </ul>
        <h3>SKALA의 두 팀 프로젝트에서 AI 서비스를 설계하고 연동·검증했습니다.</h3>
        <ul>
          <li><button aria-haspopup="dialog" onClick={() => openProject("skala")}>다국어 병원 상담 서비스</button>에서는 PM으로 사용자 시나리오와 인수조건을 설계하고 AI 답변 내용과 응답 시간을 검증했습니다.</li>
          <li><button aria-haspopup="dialog" onClick={() => openProject("news-insight-agent")}>SKTCH</button>에서는 AI 엔지니어와 협업해 기업 뉴스와 미팅 이력에 기반한 분석 결과를 화면과 API에 연동했습니다.</li>
        </ul>
      </div>
      <dl className={styles.credentials}>
        <div>
          <dt>학력</dt>
          <dd>
            <Image className={styles.school} src="/logos/jbnu.svg" width={107} height={100} alt="" unoptimized />
            전북대학교 컴퓨터공학부 졸업
            <time dateTime="2025-02">2025.02</time>
          </dd>
        </div>
        <div>
          <dt>수상</dt>
          <dd>
            <FiAward className={styles.award} aria-hidden />
            <a href="https://swuniv.jbnu.ac.kr/festival/jbnusw?gc=893BAOF&do=view&festival_id=KJzARhxzLIL678da2f1&syear=2024&page=2&content_id=farvGV2-9K7678dddb6" target="_blank" rel="noreferrer">
              산학실전캡스톤 최우수상 <FiArrowUpRight aria-hidden />
            </a>
            <time dateTime="2024">2024</time>
          </dd>
        </div>
        <div>
          <dt>자격</dt>
          <dd>
            <Image className={styles.hrdk} src="/logos/hrdk.svg" width={277} height={37} alt="한국산업인력공단" unoptimized />
            정보처리기사
            <time dateTime="2024-12">2024.12</time>
          </dd>
          <dd>
            <Image className={styles.kdata} src="/logos/kdata.png" width={428} height={97} alt="한국데이터산업진흥원" unoptimized />
            SQLD (SQL 개발자)
            <time dateTime="2024-09">2024.09</time>
          </dd>
        </div>
        <div>
          <dt>어학</dt>
          <dd>
            <Image className={styles.toeic} src="/logos/toeic.svg" width={89} height={35} alt="" unoptimized />
            <span>TOEIC Speaking <strong>IH · 150점</strong></span>
            <time dateTime="2026-09">2026.09</time>
          </dd>
        </div>
      </dl>
      <div className={styles.more}>
        <Link href="/experience">Career <FiArrowUpRight /></Link>
        <Link href="/skills">Skills <FiArrowUpRight /></Link>
      </div>
    </section>
  );
}
