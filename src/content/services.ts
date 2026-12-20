import type { Service } from "./types";

/* Deliverables follow the capability list in the studio's client portfolio. */
export const services: Service[] = [
  {
    slug: "identity",
    index: "01",
    title: "Logo & identity",
    work: ["Logo design"],
    description: "A logo people remember and a story they can repeat. We explore several directions, then build the strongest one into a complete identity.",
    deliverables: ["Brand story and tagline", "Logo design", "Colour and typography", "Mascots", "Brand guidelines"],
    tone: "surface",
    shape: "rings",
  },
  {
    slug: "packaging",
    index: "02",
    title: "Packaging",
    work: ["Packaging"],
    description: "Packs that stand out from across the shop. The product is clear, the flavour is easy to find and the whole range looks like one family.",
    deliverables: ["Pouches and labels", "Cartons and canisters", "Flavour variants", "Size adaptations", "Mock-ups and renders"],
    tone: "charcoal",
    shape: "split",
  },
  {
    slug: "campaigns",
    index: "03",
    title: "Posters & films",
    work: ["Posters", "Films"],
    description: "One strong idea in every poster and one clear feeling in every film. For launches, festivals, PR and the posts in between.",
    deliverables: ["Poster campaigns", "Social posts and stories", "Reels and ad films", "PR and marketing content", "Logo animation", "Captions and scripts"],
    tone: "soft",
    shape: "grid",
  },
  {
    slug: "digital",
    index: "04",
    title: "Websites & growth",
    work: ["Websites"],
    description: "Fast websites and apps that work on every phone, and the basics that help people find you: a Google Business profile, search and ads.",
    deliverables: ["Business websites", "Mobile apps", "Landing pages", "Google Business profile", "Search basics (SEO)", "Meta and Google ads", "Social media management"],
    tone: "lime",
    shape: "pills",
  },
];
