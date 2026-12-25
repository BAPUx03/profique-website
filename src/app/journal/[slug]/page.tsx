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
      return <h2 className="mt-8 text-[clamp(30px,3.4vw,46px)]">{block.text}</h2>;
    case "quote":
      // Pull quote: wider than the text, with a big lime mark.
      return (
        <blockquote className="relative my-10 md:-mx-[clamp(0px,8vw,140px)]">
          <span aria-hidden="true" className="pf-display absolute -top-[0.35em] left-0 text-[clamp(96px,12vw,180px)] leading-none text-brand-lime">
            “
          </span>
          <p className="pf-editorial relative max-w-none pt-[0.9em] text-[clamp(32px,4.4vw,64px)] text-brand-white">{block.text}</p>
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
        {/* How far through the note: a lime dot travels down a line at the side (wide screens). */}
        <span aria-hidden="true" className="pf-read-rail">
          <span className="pf-read-dot" />
        </span>
        <div className="mx-auto flex max-w-[calc(64ch+2*var(--gutter))] flex-col gap-6 px-[var(--gutter)] py-(--section-space) text-[19px] leading-[1.75] text-brand-white/90 md:text-[21px]">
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
