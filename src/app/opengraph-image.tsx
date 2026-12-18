import { ogSize, renderOgImage } from "@/lib/og";

export const alt = "PROFIQUE, brand and creative studio";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage("Brands that hold ground.", "Brand & creative studio");
}
