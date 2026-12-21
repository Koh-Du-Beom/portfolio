import JsonLd from "@/components/seo/JsonLd";
import SeoPageShell from "@/components/seo/SeoPageShell";
import AboutSection from "@/components/sections/AboutSection";
import { createPageMetadata, SITE_URL } from "@/lib/site";

export const metadata = createPageMetadata(
  "Profile",
  "Software Engineer 고두범의 개발 관점, 학력, 경력, SKALA 교육, 수상 및 자격을 소개합니다.",
  "/about",
);

export default function AboutPage() {
  return (
    <SeoPageShell>
      <JsonLd data={{
        "@type": "ProfilePage",
        url: `${SITE_URL}/about`,
        mainEntity: {
          "@type": "Person",
          name: "고두범",
          url: SITE_URL,
          image: `${SITE_URL}/profile.jpeg`,
          jobTitle: "Software Engineer",
          description: metadata.description,
          sameAs: ["https://github.com/Koh-Du-Beom"],
          knowsAbout: [
            "React",
            "TypeScript",
            "Next.js",
            "Three.js",
            "Spring Boot",
            "Docker",
            "PostgreSQL",
            "AI-assisted Development",
            "Serverless Architecture",
          ],
        },
      }} />
      <AboutSection />
    </SeoPageShell>
  );
}
