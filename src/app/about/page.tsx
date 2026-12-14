import TetrahedronPage from "@/components/TetrahedronPage";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata(
  "About",
  "AI Product Engineer 고두범의 개발 관점, 학력, 경력, SKALA 교육, 수상 및 자격을 소개합니다.",
  "/about",
);

export default function AboutPage() {
  return <TetrahedronPage />;
}
