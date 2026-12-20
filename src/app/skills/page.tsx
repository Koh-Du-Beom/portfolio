import SeoPageShell from "@/components/seo/SeoPageShell";
import SkillsSection from "@/components/sections/SkillsSection";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata(
  "Skills",
  "React, TypeScript, Spring Boot, PostgreSQL, Docker 및 Claude Code 실무 역량과 SKALA AI·데이터 교육 경험을 소개합니다.",
  "/skills",
);

export default function SkillsPage() {
  return (
    <SeoPageShell>
      <SkillsSection />
    </SeoPageShell>
  );
}
