import type { Metadata, Viewport } from "next";
import "@fontsource/pretendard/400.css";
import "@fontsource/pretendard/700.css";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

// Viewport 설정 (Next.js 14+ 권장 방식)
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  keywords: [
    "고두범",
    "소프트웨어 엔지니어",
    "Software Engineer",
    "풀스택 개발자",
    "프론트엔드",
    "React",
    "TypeScript",
    "Next.js",
    "Three.js",
    "서버리스",
    "Spring Boot",
    "PostgreSQL",
    "AI Agent",
    "SKTCH",
    "포트폴리오",
  ],
  authors: [{ name: "고두범" }],
  creator: "고두범",
  verification: {
    google: "V5mTC3cECaoXyCX9jHYs6WprRHopIxRMasZ8Lh80dXQ",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="relative" data-scroll-behavior="smooth">
      <body className="bg-zinc-950 text-zinc-100 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
