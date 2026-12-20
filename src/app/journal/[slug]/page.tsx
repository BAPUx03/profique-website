import { SplitReveal } from "@/components/motion/SplitReveal";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClipReveal } from "@/components/motion/ClipReveal";
import { FinalCta } from "@/components/sections/shared/FinalCta";
import { JournalList } from "@/components/sections/shared/JournalList";
import { PageHero } from "@/components/sections/shared/PageHero";
import { ContentImage } from "@/components/ui/ContentImage";
import { Tag } from "@/components/ui/Tag";
import { getJournalPost, journal } from "@/content/journal";
import type { JournalBlock } from "@/content/types";
import { pageMetadata } from "@/lib/metadata";

interface ArticleProps {
  params: Promise<{ slug: string }>;
}

/** Render unknown slugs fully before responding, so they return a real 404. */
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return journal.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ArticleProps): Promise<Metadata> {
  const post = getJournalPost((await params).slug);
  if (!post) return {};
  return pageMetadata(post.title, post.excerpt, `/journal/${post.slug}`, `/journal/${post.slug}/opengraph-image`);
}

function Block({ block }: { block: JournalBlock }) {
  switch (block.type) {
    case "h2":
      return <h2 className="mt-6 text-[clamp(28px,3vw,40px)]">{block.text}</h2>;
    case "quote":
      return (
        <blockquote className="my-6 border-l-4 border-brand-lime pl-6 font-heading text-[clamp(26px,3vw,40px)] font-bold leading-[1.2] tracking-[-0.02em]">
          {block.text}
        </blockquote>
      );
    case "list":
      return (
        <ul className="list-disc pl-6 marker:text-brand-lime">
          {block.items.map((item) => (
            <li key={item} className="py-1">
              {item}
            </li>
          ))}
        </ul>
      );
    default:
      return <p>{block.text}</p>;
  }
}

export default async function ArticlePage({ params }: ArticleProps) {
  const { slug } = await params;
  const post = getJournalPost(slug);
  if (!post) notFound();
  const more = journal.filter((other) => other.slug !== post.slug).slice(0, 3);

  return (
    <main>
      <article>
        <PageHero title={post.title} size="long" intro={post.excerpt}>
          <p className="mt-8 flex items-center gap-4 text-muted">
            <Tag>{post.category}</Tag>
            {post.year}
          </p>
        </PageHero>
        <div className="container">
          <ClipReveal className="aspect-[4/3] md:aspect-[2/1]">
            <ContentImage src={post.cover.src} alt={post.cover.alt} sizes="(min-width: 1400px) 1280px, 100vw" />
          </ClipReveal>
        </div>
        <div className="mx-auto flex max-w-[calc(68ch+2*var(--gutter))] flex-col gap-6 px-[var(--gutter)] py-(--section-space) text-lg leading-[1.7]">
          {post.body.map((block, index) => (
            <Block key={index} block={block} />
          ))}
        </div>
      </article>
      <section className="container pb-(--section-space)">
        <SplitReveal as="h2" by="words" text="More notes." className="mb-10" />
        <JournalList posts={more} />
      </section>
      <FinalCta />
    </main>
  );
}
