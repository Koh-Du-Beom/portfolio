import { renderOpenGraphImage } from "@/components/seo/openGraphImage";

export { contentType, size } from "@/components/seo/openGraphImage";
export const alt = "고두범 포트폴리오 · Software Engineer";

export default function OpenGraphImage() {
  return renderOpenGraphImage();
}
