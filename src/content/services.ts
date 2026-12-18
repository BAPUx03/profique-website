import type { Service } from "./types";

/* Deliverables follow the capability list in the studio's client portfolio. */
export const services: Service[] = [
  {
    slug: "identity",
    index: "01",
    title: "Logo & identity",
    work: ["Logo design"],
    description: "A name, a mark and a story people can repeat. We explore several directions, then build the one that fits.",
    deliverables: ["Brand story and tagline", "Logo design", "Colour and typography", "Mascots", "Brand guidelines"],
    tone: "surface",
    shape: "rings",
  },
  {
    slug: "packaging",
    index: "02",
    title: "Packaging",
    work: ["Packaging"],
    description: "Packs that read from across the shop. The product is clear, the flavour is easy to find and the range looks like one family.",
    deliverables: ["Pouches and labels", "Cartons and canisters", "Flavour variants", "Size adaptations", "Mock-ups and renders"],
    tone: "charcoal",
    shape: "split",
  },
  {
    slug: "campaigns",
    index: "03",
    title: "Posters & films",
    work: ["Posters", "Films"],
    description: "One strong idea per poster and one clear feeling per film. Made for launches, festivals and everyday social posts.",
    deliverables: ["Poster campaigns", "Social posts and stories", "Reels and ad films", "Logo animation", "Captions and scripts"],
    tone: "soft",
    shape: "grid",
  },
  {
    slug: "digital",
    index: "04",
    title: "Websites & growth",
    work: [],
    description: "Fast, mobile-first websites, and the basics that help people find you: Google Business, search and ads.",
    deliverables: ["Business websites", "Landing pages", "Google Business profile", "SEO foundation", "Meta and Google ads"],
    tone: "lime",
    shape: "pills",
  },
];
