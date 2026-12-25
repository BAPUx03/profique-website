import { DisciplineRows, type Discipline } from "@/components/sections/home/DisciplineRows";
import { projects } from "@/content/projects";
import { reels } from "@/content/reels";
import { services } from "@/content/services";
import { films, logos, packs } from "@/content/showcase";
import { websites } from "@/content/websites";

/** Real work for each discipline, picked here on the server so the browser only gets the pictures it shows. */
const WORK: Record<string, Discipline["work"]> = {
  identity: logos.slice(0, 7).map((logo) => ({ src: logo.src, background: logo.background, fit: "contain" })),
  packaging: packs.filter((_, index) => index % 5 === 0).map((pack) => ({ src: pack.src, background: pack.background, fit: "contain" })),
  campaigns: [
    ...projects.flatMap((project) => project.posters ?? []).slice(0, 4).map((poster) => ({ src: poster.src, background: "#171717", fit: "cover" as const })),
    ...films.slice(0, 3).map((film) => ({ src: `/work/films/${film.id}.webp`, background: "#0b0b0b", fit: "cover" as const })),
  ],
  digital: Object.values(websites).flatMap((site) => [
    { src: site.desktop, background: "#171717", fit: "top" as const },
    { src: site.phone, background: "#171717", fit: "top" as const },
  ]).slice(0, 7),
};

const rows: Discipline[] = [
  ...services.map((service) => ({
    index: service.index,
    title: service.title,
    text: service.description,
    href: `/services#${service.slug}`,
    work: WORK[service.slug] ?? [],
  })),
  {
    index: String(services.length + 1).padStart(2, "0"),
    title: "PR & marketing",
    text: "Reels, launches and stories that get a brand talked about, planned and made by the same team that designs it.",
    href: "/pr",
    work: reels.slice(0, 7).map((reel) => ({ src: `/reels/${reel.id}.webp`, background: "#0b0b0b", fit: "cover" })),
  },
];

/** What the studio does, as big rows. Each opens into a strip of the real work. Replaces the capability cards on the homepage. */
export function Disciplines() {
  return (
    <section data-chapter="Disciplines" className="container py-(--section-space)">
      <div className="mb-10 flex items-end justify-between gap-6 md:mb-16">
        <h2 className="max-w-[12ch]">Everything your brand needs.</h2>
        <p className="pf-label hidden text-muted md:block">Hover or tap a row</p>
      </div>
      <DisciplineRows rows={rows} />
    </section>
  );
}
