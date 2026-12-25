import { tintOf } from "@/lib/tint";
import type { Metadata } from "next";
import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { BrandFlow } from "@/components/sections/shared/BrandFlow";
import { BrandColours, BrandIdeas } from "@/components/sections/shared/BrandWorld";
import { BrandStorySection } from "@/components/sections/shared/BrandStorySection";
import { BrandTale } from "@/components/sections/shared/BrandTale";
import { ChapterSpread } from "@/components/sections/shared/ChapterSpread";
import { NextProject } from "@/components/sections/shared/NextProject";
import { PackStage } from "@/components/sections/shared/PackStage";
import { FilmShowcase } from "@/components/sections/shared/FilmShowcase";
import { FinalCta } from "@/components/sections/shared/FinalCta";
import { ProjectScene } from "@/components/sections/shared/ProjectScene";
import { brandNotes } from "@/content/brand-notes";
import { getProject, projects } from "@/content/projects";
import { films, packs } from "@/content/showcase";
import { site } from "@/content/site";
import { websites } from "@/content/websites";
import { pageMetadata } from "@/lib/metadata";

interface CaseStudyProps {
  params: Promise<{ slug: string }>;
}

/** Render unknown slugs fully before responding, so they return a real 404. */
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: CaseStudyProps): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return pageMetadata(project.name, project.summary, `/work/${project.slug}`, `/work/${project.slug}/opengraph-image`);
}

export default async function CaseStudyPage({ params }: CaseStudyProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const web = websites[project.slug];
  const notes = brandNotes[project.slug];
  const projectFilms = films.filter((film) => film.project === project.slug);
  // Packs to pick up. Tubs, cans, boxes and drinks are round or square, so they are left out of the pouch.
  const projectPacks = packs.filter((pack) => project.name.startsWith(pack.brand) && !/tub|can|box|revolt/.test(pack.src));
  const tint = tintOf(project) ?? "#171717";

  const meta = [
    ["Client", project.client],
    ["Industry", project.industry],
    ["Our role", project.role],
    ["Year", String(project.year)],
  ];
  const chapters = [
    ["The brand", notes.about],
    ["The challenge", project.challenge],
    ["The idea", project.approach],
    ["What we made", project.made],
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.summary,
    dateCreated: String(project.year),
    url: `${site.url}/work/${project.slug}`,
    creator: { "@type": "Organization", name: site.name },
  };

  return (
    <main data-tint={tintOf(project)}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      {/* Full-screen scene with the name over it. The "Next project" scene of the page before grows into it (share="morph"). */}
      <section data-chapter={project.name} className="relative h-svh min-h-[560px] overflow-hidden">
        <ViewTransition name={`scene-${project.slug}`} share="morph" default="none">
          <div className="absolute inset-0">
            <ProjectScene project={project} priority />
          </div>
        </ViewTransition>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent pb-[clamp(28px,5vw,64px)] pt-48">
          <div className="container">
            <SplitReveal as="h1" by="words" text={`${project.name}.`} className="pf-display max-w-[14ch] text-[clamp(48px,10vw,176px)]" />
            <p className="mt-5 max-w-[52ch] text-lg text-brand-white/85">{project.summary}</p>
          </div>
        </div>
      </section>

      <div className="container pb-(--section-space) pt-10">
        <dl className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {meta.map(([label, value]) => (
            <div key={label} className="border-t border-border pt-4">
              <dt className="pf-label text-muted">{label}</dt>
              <dd className="mt-2 font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
        {web?.url ? (
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-1">
            {[[`Visit ${web.address}`, web.url], ...(web.app ? [["App Store", web.app.ios], ["Google Play", web.app.android]] : [])].map(([text, href]) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="group inline-block py-2 text-lg font-bold no-underline">
                <span className="draw-underline">{text} ↗</span>
              </a>
            ))}
          </div>
        ) : null}
      </div>

      <BrandTale lines={project.tale} name={project.name} />

      <ChapterSpread chapters={chapters as [string, string][]} images={project.gallery.slice(0, 4)} tint={tint} />

      {project.story ? (
        <div className="container pb-(--section-space)">
          <BrandStorySection story={project.story} />
        </div>
      ) : null}

      {projectPacks.length > 0 ? <PackStage packs={projectPacks} brand={projectPacks[0].brand} /> : null}

      <div className="container pb-(--section-space)">
        <BrandFlow project={project} />
      </div>

      {projectFilms.length > 0 ? <FilmShowcase title="On screen." intro="Tap any film to watch it with sound." groups={[{ name: project.name, films: projectFilms }]} /> : null}

      {/* Posters borrow the brand's colours. The palette is only shown when the studio worked on the pack or logo. */}
      {project.posters ? null : <BrandColours notes={notes} />}
      <BrandIdeas notes={notes} />

      <NextProject href={`/work/${next.slug}`} name={next.name}>
        <ViewTransition name={`scene-${next.slug}`} share="morph" default="none">
          <div className="absolute inset-0">
            <ProjectScene project={next} decorative />
          </div>
        </ViewTransition>
      </NextProject>
      <FinalCta />
    </main>
  );
}
