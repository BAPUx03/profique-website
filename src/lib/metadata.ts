import type { Metadata } from "next";
import { site } from "@/content/site";

/** Title, description, canonical URL and social tags for one page. */
export function pageMetadata(title: string, description: string, path: string, image = "/opengraph-image"): Metadata {
  const socialTitle = `${title} — ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName: site.name,
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: [image] },
  };
}
