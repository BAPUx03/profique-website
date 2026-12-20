import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { BrandFlow } from "@/components/sections/shared/BrandFlow";
import { BrandColours, BrandIdeas } from "@/components/sections/shared/BrandWorld";
import { BrandStorySection } from "@/components/sections/shared/BrandStorySection";
import { BrandTale } from "@/components/sections/shared/BrandTale";
import { FilmShowcase } from "@/components/sections/shared/FilmShowcase";
import { FinalCta } from "@/components/sections/shared/FinalCta";
import { PageHero } from "@/components/sections/shared/PageHero";
import { ProjectScene } from "@/components/sections/shared/ProjectScene";
import { brandNotes } from "@/content/brand-notes";
import { getProject, projects } from "@/content/projects";
import { films } from "@/content/showcase";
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
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <PageHero title={project.name} size="long" intro={project.summary}>
        <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-border pt-6 lg:grid-cols-4">
          {meta.map(([label, value]) => (
            <div key={label}>
              <dt className="text-[15px] text-muted">{label}</dt>
              <dd className="mt-1 font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
        {web?.url ? (
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-1">
            {[[`Visit ${web.address}`, web.url], ...(web.app ? [["App Store", web.app.ios], ["Google Play", web.app.android]] : [])].map(([text, href]) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer" data-cursor="link" className="group inline-block py-2 text-lg font-bold no-underline">
                <span className="draw-underline">{text} ↗</span>
              </a>
            ))}
          </div>
        ) : null}
      </PageHero>
      <div className="relative h-[60svh] overflow-hidden md:h-[88svh]">
        <ProjectScene project={project} priority />
      </div>

      <BrandTale lines={project.tale} name={project.name} />

      <div className="container flex flex-col gap-[clamp(48px,9vw,128px)] pb-[clamp(72px,14vw,200px)]">
        {chapters.map(([title, text]) => (
          <section key={title} className="grid gap-6 md:grid-cols-12">
            <SplitReveal as="h2" text={title} className="md:col-span-5" />
            <p className="text-lg leading-[1.6] text-brand-white/80 md:text-xl md:col-span-7">{text}</p>
          </section>
        ))}
      </div>

      {project.story ? (
        <div className="container pb-[clamp(72px,14vw,200px)]">
          <BrandStorySection story={project.story} />
        </div>
      ) : null}

      <div className="container pb-[clamp(72px,14vw,200px)]">
        <BrandFlow project={project} />
      </div>

      {projectFilms.length > 0 ? <FilmShowcase title="On screen." intro="Tap any film to watch it with sound." groups={[{ name: project.name, films: projectFilms }]} /> : null}

      {/* Posters borrow the brand's colours. The palette is only shown when the studio worked on the pack or logo. */}
      {project.posters ? null : <BrandColours notes={notes} />}
      <BrandIdeas notes={notes} />

      <TransitionLink
        href={`/work/${next.slug}`}
        data-cursor="view"
        className="group relative block overflow-hidden border-t border-border no-underline"
      >
        <span className="absolute inset-0 scale-105 opacity-0 transition-[opacity,scale] duration-reveal ease-brand group-hover:scale-100 group-hover:opacity-45 group-focus-visible:opacity-45 [@media(hover:none)]:opacity-35">
          <ProjectScene project={next} decorative />
        </span>
        <span className="container relative block py-[clamp(72px,14vw,200px)]">
          <span className="block text-muted">Next project</span>
          <span className="mt-4 block font-heading text-[clamp(40px,9vw,136px)] font-bold leading-none tracking-[-0.035em]">
            {next.name}
          </span>
        </span>
      </TransitionLink>
      <FinalCta />
    </main>
  );
}
