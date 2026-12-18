import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClipImage } from "@/components/motion/ClipImage";
import { CountUp } from "@/components/motion/CountUp";
import { Parallax } from "@/components/motion/Parallax";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { FinalCta } from "@/components/sections/shared/FinalCta";
import { PageHero } from "@/components/sections/shared/PageHero";
import { ContentImage } from "@/components/ui/ContentImage";
import { getProject, projects } from "@/content/projects";
import { site } from "@/content/site";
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

  const meta = [
    ["Client", project.client],
    ["Year", String(project.year)],
    ["Services", project.services.join(", ")],
    ["Role", project.role],
  ];
  const chapters = [
    ["Challenge", project.challenge],
    ["Approach", project.approach],
    ["Outcome", project.outcome],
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
      </PageHero>
      <div className="relative h-[60svh] overflow-hidden md:h-[90svh]">
        <Parallax speed={8} className="absolute inset-x-0 -inset-y-[12%]">
          <div className="relative h-full">
            <ContentImage src={project.cover.src} alt={project.cover.alt} sizes="100vw" priority />
          </div>
        </Parallax>
      </div>

      <div className="container flex flex-col gap-[clamp(64px,9vw,128px)] py-[clamp(96px,14vw,200px)]">
        {chapters.map(([title, text]) => (
          <section key={title} className="grid gap-6 md:grid-cols-12">
            <SplitReveal as="h2" text={title} className="md:col-span-5" />
            <p className="text-xl leading-[1.6] text-brand-white/80 md:col-span-7">{text}</p>
          </section>
        ))}
      </div>

      <section aria-label="Project images" className="container grid gap-6 md:grid-cols-2">
        {project.gallery.map((image) => (
          <ClipImage
            key={image.src}
            src={image.src}
            alt={image.alt}
            className={image.layout === "full" ? "aspect-[8/5] md:col-span-2" : "aspect-[4/5]"}
          />
        ))}
      </section>

      <section aria-label="Results" className="container py-[clamp(96px,14vw,200px)]">
        <dl className="grid gap-10 sm:grid-cols-2">
          {project.results.map((result) => (
            <div key={result.label} className="flex flex-col-reverse border-t border-border pt-6">
              <dt className="mt-2 text-muted">{result.label}</dt>
              <dd className="font-heading text-[clamp(64px,10vw,152px)] font-bold leading-none tracking-[-0.035em]">
                <CountUp value={result.value} suffix={result.suffix} suffixClassName="text-brand-lime" />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <TransitionLink
        href={`/work/${next.slug}`}
        data-cursor="view"
        className="group relative block overflow-hidden border-t border-border no-underline"
      >
        <span className="absolute inset-0 scale-105 opacity-0 transition-[opacity,scale] duration-reveal ease-brand group-hover:scale-100 group-hover:opacity-60 group-focus-visible:opacity-60">
          <ContentImage src={next.cover.src} alt="" sizes="100vw" />
        </span>
        <span className="container relative block py-[clamp(96px,14vw,200px)]">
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
