import type { Service } from "./types";

/*
 * Four disciplines. Descriptions and deliverables are placeholder copy (TODO: replace).
 */

// TODO: replace (whole list, all copy below is placeholder)
export const services: Service[] = [
  {
    slug: "strategy",
    index: "01",
    title: "Strategy",
    description:
      "We find the position your business can own. Research, positioning and a clear story that your team can act on.",
    deliverables: ["Market research", "Brand positioning", "Naming", "Brand voice", "Messaging framework"], // TODO: replace
    tone: "surface",
    shape: "rings",
  },
  {
    slug: "identity",
    index: "02",
    title: "Identity",
    description:
      "Logos, colour, type and the rules that keep them consistent. Built to hold their ground on every surface.",
    deliverables: ["Logo design", "Colour system", "Typography", "Brand guidelines", "Packaging systems"], // TODO: replace
    tone: "charcoal",
    shape: "split",
  },
  {
    slug: "digital",
    index: "03",
    title: "Digital",
    description:
      "Websites, product interfaces and digital experiences that load fast, read clearly and convert without pressure.",
    deliverables: ["Website design", "Product UX", "Interface systems", "Motion design", "Front-end build"], // TODO: replace
    tone: "soft",
    shape: "grid",
  },
  {
    slug: "content",
    index: "04",
    title: "Content",
    description:
      "Photography direction, film, and social content that keeps the brand recognisable at every size and speed.",
    deliverables: ["Art direction", "Short-form film", "Photography", "Social systems", "Launch campaigns"], // TODO: replace
    tone: "lime",
    shape: "pills",
  },
];
