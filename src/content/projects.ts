import type { Project } from "./types";

/*
 * Placeholder case studies. Client names are fictional. Every entry is placeholder copy:
 * replace the TODO-marked entries with real work before launch.
 */

// TODO: replace (whole list, all entries below are placeholder)
export const projects: Project[] = [
  {
    // TODO: replace
    slug: "northline-coffee",
    name: "Northline Coffee",
    client: "Northline Coffee Co.", // TODO: replace
    year: 2025,
    role: "Identity, packaging", // TODO: replace
    services: ["Identity", "Packaging"],
    summary: "A roaster identity built on cold-brew clarity and bold shelf presence.",
    challenge:
      "A small roaster with a loyal following had no shelf presence. Every bag looked like the one next to it.",
    approach:
      "We reduced the system to one mark, one colour and one typographic voice, then built a packaging range that reads from three metres away.",
    outcome:
      "The new range launched in 40 cafes within a quarter and became the brand's main point of retail contact.",
    results: [
      { value: 40, suffix: "+", label: "Cafes stocking the range" }, // TODO: replace
      { value: 3, suffix: "x", label: "Shelf sell-through" }, // TODO: replace
    ],
    cover: { src: "/placeholders/project-northline-cover.svg", alt: "Northline Coffee project cover" },
    gallery: [
      { src: "/placeholders/project-northline-1.svg", alt: "Northline packaging range", layout: "full" },
      { src: "/placeholders/project-northline-2.svg", alt: "Northline bag detail", layout: "half" },
      { src: "/placeholders/project-northline-3.svg", alt: "Northline logo system", layout: "half" },
    ],
  },
  {
    // TODO: replace
    slug: "vanta-fintech",
    name: "Vanta Fintech",
    client: "Vanta Pay", // TODO: replace
    year: 2025,
    role: "Strategy, digital product", // TODO: replace
    services: ["Strategy", "Digital"],
    summary: "A payments app that explains money in plain language.",
    challenge:
      "Users trusted the product but did not understand its fees. Support volume was rising with every release.",
    approach:
      "We rewrote the onboarding around three decisions, tested each screen with real users and rebuilt the fee screens as a single, legible summary.",
    outcome: "Onboarding completion rose and support tickets about fees dropped sharply in the first quarter.",
    results: [
      { value: 28, suffix: "%", label: "Higher onboarding completion" }, // TODO: replace
      { value: 35, suffix: "%", label: "Fewer fee-related tickets" }, // TODO: replace
    ],
    cover: { src: "/placeholders/project-vanta-cover.svg", alt: "Vanta Fintech project cover" },
    gallery: [
      { src: "/placeholders/project-vanta-1.svg", alt: "Vanta onboarding screens", layout: "full" },
      { src: "/placeholders/project-vanta-2.svg", alt: "Vanta fee summary", layout: "half" },
      { src: "/placeholders/project-vanta-3.svg", alt: "Vanta brand palette", layout: "half" },
    ],
  },
  {
    // TODO: replace
    slug: "kora-skincare",
    name: "Kora Skincare",
    client: "Kora Botanicals", // TODO: replace
    year: 2024,
    role: "Packaging, identity", // TODO: replace
    services: ["Packaging", "Identity"],
    summary: "Minimal skincare packaging that feels calm on the shelf and precise in the hand.",
    challenge:
      "The range was strong but the packaging competed with louder brands. The product needed to feel considered, not loud.",
    approach:
      "We built a neutral system with one accent colour, a tactile board stock and a tight set of label rules that scale across the range.",
    outcome: "The range moved into premium retail and the brand reported its first repeat-purchase growth.",
    results: [
      { value: 12, label: "New retail partners" }, // TODO: replace
      { value: 2, suffix: "x", label: "Repeat purchase rate" }, // TODO: replace
    ],
    cover: { src: "/placeholders/project-kora-cover.svg", alt: "Kora Skincare project cover" },
    gallery: [
      { src: "/placeholders/project-kora-1.svg", alt: "Kora product range", layout: "full" },
      { src: "/placeholders/project-kora-2.svg", alt: "Kora label detail", layout: "half" },
      { src: "/placeholders/project-kora-3.svg", alt: "Kora box system", layout: "half" },
    ],
  },
  {
    // TODO: replace
    slug: "atlas-mobility",
    name: "Atlas Mobility",
    client: "Atlas Mobility Ltd.", // TODO: replace
    year: 2025,
    role: "Strategy, digital", // TODO: replace
    services: ["Strategy", "Digital"],
    summary: "A rebrand and booking platform for a city bike-share network.",
    challenge:
      "The network was fast but its brand said nothing about why people should use it over a taxi or their own car.",
    approach:
      "We defined the brand around everyday freedom, then built a booking flow that works in under 30 seconds on a weak connection.",
    outcome: "Booking time fell and the network grew its daily active riders through the first winter season.",
    results: [
      { value: 30, suffix: "s", label: "Average booking time" }, // TODO: replace
      { value: 18, suffix: "%", label: "Growth in daily riders" }, // TODO: replace
    ],
    cover: { src: "/placeholders/project-atlas-cover.svg", alt: "Atlas Mobility project cover" },
    gallery: [
      { src: "/placeholders/project-atlas-1.svg", alt: "Atlas booking flow", layout: "full" },
      { src: "/placeholders/project-atlas-2.svg", alt: "Atlas station signage", layout: "half" },
      { src: "/placeholders/project-atlas-3.svg", alt: "Atlas brand grid", layout: "half" },
    ],
  },
  {
    // TODO: replace
    slug: "somi-tea",
    name: "Somi Tea",
    client: "Somi Tea House", // TODO: replace
    year: 2024,
    role: "Identity, packaging", // TODO: replace
    services: ["Identity", "Packaging"],
    summary: "A tea house identity drawn from slow pouring and quiet rooms.",
    challenge: "The tea was excellent but the brand looked like a generic gift shop.",
    approach:
      "We wrote a brand voice around patience, designed a typographic mark that feels hand-set and built a tin system that opens like a ritual.",
    outcome: "The tins became the most photographed object in the tea house and the range sold out its first batch.",
    results: [
      { value: 4, label: "Tea blends in the range" }, // TODO: replace
      { value: 100, suffix: "%", label: "First batch sold out" }, // TODO: replace
    ],
    cover: { src: "/placeholders/project-somi-cover.svg", alt: "Somi Tea project cover" },
    gallery: [
      { src: "/placeholders/project-somi-1.svg", alt: "Somi tin range", layout: "full" },
      { src: "/placeholders/project-somi-2.svg", alt: "Somi tea house signage", layout: "half" },
      { src: "/placeholders/project-somi-3.svg", alt: "Somi mark detail", layout: "half" },
    ],
  },
  {
    // TODO: replace
    slug: "helio-energy",
    name: "Helio Energy",
    client: "Helio Energy Systems", // TODO: replace
    year: 2026,
    role: "Content, digital", // TODO: replace
    services: ["Content", "Digital"],
    summary: "A content system that makes rooftop solar understandable in under a minute.",
    challenge:
      "The product was technical and the sales team was spending hours explaining the same things to every household.",
    approach:
      "We built a short-form film series and an interactive savings calculator that answer the top questions before the first call.",
    outcome: "Qualified leads rose and the average sales call got shorter because the basics were already understood.",
    results: [
      { value: 60, suffix: "s", label: "Average explainer length" }, // TODO: replace
      { value: 3, suffix: "x", label: "More qualified leads" }, // TODO: replace
    ],
    cover: { src: "/placeholders/project-helio-cover.svg", alt: "Helio Energy project cover" },
    gallery: [
      { src: "/placeholders/project-helio-1.svg", alt: "Helio film still", layout: "full" },
      { src: "/placeholders/project-helio-2.svg", alt: "Helio calculator", layout: "half" },
      { src: "/placeholders/project-helio-3.svg", alt: "Helio social cut", layout: "half" },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
