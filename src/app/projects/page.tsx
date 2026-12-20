import SeoPageShell from "@/components/seo/SeoPageShell";
import ProjectsSection from "@/components/sections/ProjectsSection";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata(
  "Projects",
  "비탈면 유지관리 플랫폼, 백엔드 API·이미지 처리, 협회 업무 시스템, 보안 환경 구축 및 News Insight Agent 등 프로젝트의 기여와 문제 해결 경험을 소개합니다.",
  "/projects",
);

export default function ProjectsPage() {
  return (
    <SeoPageShell>
      <ProjectsSection />
    </SeoPageShell>
  );
}
