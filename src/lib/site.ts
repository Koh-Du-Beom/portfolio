import type { Metadata } from "next";

export const SITE_URL = "https://dubeom.com";

export const SITE_NAME = "고두범 포트폴리오";

export const SITE_DESCRIPTION =
  "Software Engineer 고두범의 포트폴리오입니다. 3D·GIS 플랫폼, 기업 뉴스 분석 서비스, 전자결재 시스템 등 직접 개발한 프로젝트를 인터랙티브 프레젠테이션으로 소개합니다.";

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
