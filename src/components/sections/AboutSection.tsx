"use client";

import { motion } from "framer-motion";

const highlights = [
  {
    keyword: "협회 실무자와 예산 집계 기준을 정했습니다.",
    desc: "협회 업무 시스템의 프론트엔드를 전담했습니다. 품의와 결의가 함께 집계되는 문제를 실무자·백엔드 담당자와 검토하고, 최종 승인된 결의만 집행액에 반영하도록 화면을 수정했습니다.",
  },
  {
    keyword: "현장 조사자가 파일 전송과 분석을 기다리는 불편을 줄였습니다.",
    desc: "비탈면 유지관리 플랫폼 dpre.kr의 프론트엔드를 전담하고 서비스 구축부터 배포·운영까지 담당했습니다. 대용량 파일 업로드가 끊기면 남은 부분만 이어서 전송하도록 구현했습니다. GPU 분석 중 화면을 열어 둘 필요가 없도록 메일 알림을 제안하고 분석 API와 연동했습니다.",
  },
  {
    keyword: "화면 설계부터 API 개발과 서비스 운영까지 맡았습니다.",
    desc: "디프리에서 이미지 교체 실패 시 기존 파일을 유지하도록 복구 로직을 구현하고 배포를 자동화했습니다. SKALA에서는 News Insight Agent의 화면 설계를 전담하고 기업별 뉴스 조회 API와 주간 브리핑 발행 기능을 개발했습니다.",
  },
];

const education = [
  {
    period: "2026.07 ~ 2026.12.18",
    institution: "SK AI Leader Academy (SKALA)",
    detail: "AI·데이터 처리, RAG·AI Agent, 모델 서빙 및 클라우드 네이티브 실습",
  },
  {
    period: "2019.03 ~ 2025.02",
    institution: "전북대학교",
    detail: "컴퓨터공학부 졸업",
  },
];

const career = [
  {
    period: "2024.12 ~ 2026.07.01",
    company: "주식회사 디프리",
    role: "소프트웨어 엔지니어",
  },
];

const awards = [
  {
    period: "2024",
    title: "산학실전캡스톤 최우수상",
    detail: "주최: 전북대학교 SW중심대학",
    link: "https://swuniv.jbnu.ac.kr/festival/jbnusw?gc=893BAOF&do=view&festival_id=KJzARhxzLIL678da2f1&syear=2024&page=2&content_id=farvGV2-9K7678dddb6",
  },
];

const certifications = [
  { title: "TOEIC Speaking IH · 150점", period: "2026.09.06 응시" },
  { title: "정보처리기사", period: "2024.12 취득" },
  { title: "SQLD", period: "2024.09 취득" },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 md:py-32"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-4xl px-6">
        <motion.h2
          id="about-heading"
          className="text-3xl font-bold text-zinc-100"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          About
        </motion.h2>
        <p className="mt-2 text-sm font-medium text-zinc-400">Software Engineer · 소프트웨어 엔지니어</p>
        <motion.p
          className="mt-4 text-xl font-semibold leading-relaxed text-blue-400"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
        >
          비즈니스의 요구를 구체화하고,
          <br />
          제품으로 실현합니다.
        </motion.p>

        {/* Highlights */}
        <ul className="mt-10 grid gap-4">
          {highlights.map((item, i) => (
            <motion.li
              key={i}
              className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 transition-colors hover:border-zinc-700"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                <strong className="text-base font-semibold text-zinc-100">
                  {item.keyword}
                </strong>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {item.desc}
              </p>
            </motion.li>
          ))}
        </ul>

        {/* Info Grid 2x2 */}
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-zinc-100">Education</h3>
            <div className="mt-4 space-y-4">
              {education.map((edu, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 transition-colors hover:border-zinc-700"
                >
                  <p className="text-xs font-mono text-zinc-500">
                    {edu.period}
                  </p>
                  <p className="mt-1 text-base font-semibold text-zinc-200">
                    {edu.institution}
                  </p>
                  <p className="mt-0.5 text-sm text-zinc-400">{edu.detail}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Career */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-xl font-bold text-zinc-100">Career</h3>
            <div className="mt-4 space-y-4">
              {career.map((job, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 transition-colors hover:border-zinc-700"
                >
                  <p className="text-xs font-mono text-zinc-500">
                    {job.period}
                  </p>
                  <p className="mt-1 text-base font-semibold text-zinc-200">
                    {job.company}
                  </p>
                  <p className="mt-0.5 text-sm text-zinc-400">{job.role}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Awards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-xl font-bold text-zinc-100">Awards</h3>
            <div className="mt-4 space-y-4">
              {awards.map((award, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 transition-colors hover:border-zinc-700"
                >
                  <p className="text-xs font-mono text-zinc-500">
                    {award.period}
                  </p>
                  <p className="mt-1 text-base font-semibold text-zinc-200">
                    {award.title}
                  </p>
                  <p className="mt-0.5 text-sm text-zinc-400">
                    {award.detail}
                  </p>
                  {award.link && (
                    <a
                      href={award.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-xs text-blue-400 hover:text-blue-300 underline underline-offset-2"
                    >
                      수상 증빙 보기
                    </a>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-xl font-bold text-zinc-100">Certifications & Languages</h3>
            <div className="mt-4 space-y-4">
              {certifications.map((cert, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 transition-colors hover:border-zinc-700"
                >
                  <p className="mt-1 text-base font-semibold text-zinc-200">
                    {cert.title}
                  </p>
                  <p className="mt-0.5 text-xs font-mono text-zinc-500">
                    {cert.period}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
