import SeoPageShell from "@/components/seo/SeoPageShell";
import ExperienceSection from "@/components/sections/ExperienceSection";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata(
  "Career",
  "디프리 소프트웨어 엔지니어 실무, Tilon·Koscom 산학 프로젝트 및 SKALA 교육과 프로젝트를 소개합니다.",
  "/experience",
);

export default function ExperiencePage() {
  return (
    <SeoPageShell>
      <ExperienceSection />
    </SeoPageShell>
  );
}
