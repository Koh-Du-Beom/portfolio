"use client";

import { motion } from "framer-motion";

const highlights = [
  {
    keyword: "비즈니스의 요구를 구체화하고, 제품으로 실현합니다.",
    desc: "현장 비탈면 조사부터 3D 분석·측정, 법정 조사 보고서 작성까지 이어지는 업무를 디지털 플랫폼으로 구현했습니다. 협회 실무자 및 사내 사업·운영 담당자와 요구사항과 업무 규칙을 협의하고, 화면·기능·API 명세와 검수 기준으로 구체화해 실제 제품에 반영했습니다.",
  },
  {
    keyword: "Zero-base에서 시작해, 운영 가능한 플랫폼을 만들어왔습니다.",
    desc: "비탈면 유지관리 플랫폼 dpre.kr의 프론트엔드를 전담하고 서비스 구축부터 배포·운영까지 담당했습니다. 3D 데이터의 업로드·분석·조회, 이미지 데이터의 실패 복구 및 테스트, 배포 자동화로 현장 사용자가 업무를 안정적으로 이어갈 수 있는 환경을 구축했습니다.",
  },
  {
    keyword: "SKALA 두 팀 프로젝트에서 AI 서비스의 설계와 연동을 맡았습니다.",
    desc: "디프리에서 프론트엔드로 시작해 백엔드 API·스토리지·인프라까지 역할을 넓혔고, 협회 업무 시스템에서는 Claude Code를 활용한 개발·검수 환경을 구성했습니다. SKALA 다국어 상담 서비스에서는 PM으로 사용자 시나리오를 설계하고 응답 품질과 속도를 검증했습니다. SKTCH에서는 AI 엔지니어와 협업해 분석 결과와 근거를 확인하는 화면과 API를 개발했습니다.",
  },
];

const education = [
  {
    period: "2026.07 ~ 현재",
    institution: "SK AI Leader Academy (SKALA) · 교육 중",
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
        <p className="mt-2 text-sm font-medium text-zinc-400">AI Product Engineer</p>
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
