import { getJournalPost, journal } from "@/content/journal";
import { ogSize, renderOgImage } from "@/lib/og";

export const alt = "PROFIQUE journal article";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return journal.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getJournalPost((await params).slug);
  return renderOgImage(post?.title ?? "Journal", "Journal");
}
