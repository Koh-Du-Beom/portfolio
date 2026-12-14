import type { Metadata } from "next";

export const SITE_URL = "https://dubeom.com";

export const SITE_NAME = "고두범 포트폴리오";

export const SITE_DESCRIPTION =
  "프론트엔드에서 백엔드·인프라·AI 기반 서비스 개발까지 역할을 확장해 온 AI Product Engineer 고두범의 포트폴리오입니다. 3D·GIS 플랫폼, 업무 시스템 및 News Insight Agent 프로젝트를 소개합니다.";

export function createPageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "ko_KR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
    },
  };
}
