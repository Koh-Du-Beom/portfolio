import Portfolio from "@/components/home/Portfolio";
import JsonLd from "@/components/seo/JsonLd";
import { createPageMetadata, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata = createPageMetadata(
  "고두범 | Software Engineer 포트폴리오",
  SITE_DESCRIPTION,
  "/",
);

export default function Home() {
  return (
    <>
      <JsonLd data={{
        "@type": "WebSite",
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        inLanguage: "ko",
      }} />
      <Portfolio />
    </>
  );
}
