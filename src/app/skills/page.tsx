import SeoPageShell from "@/components/seo/SeoPageShell";
import SkillsSection from "@/components/sections/SkillsSection";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata(
  "Skills",
  "React와 Spring Boot 기반 웹 개발, 배포 자동화, 테스트 경험을 소개합니다. SKALA 개인 실습 야르럭에서는 LangChain과 FAISS로 수하물 규정 RAG를 구현했습니다.",
  "/skills",
);

export default function SkillsPage() {
  return (
    <SeoPageShell>
      <SkillsSection />
    </SeoPageShell>
  );
}
