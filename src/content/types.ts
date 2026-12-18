/**
 * Content types. Components only depend on these shapes, so a CMS (Sanity) can later
 * replace the typed local files without touching any component.
 */

export type Discipline = "Strategy" | "Identity" | "Digital" | "Content" | "Packaging";

export interface ImageRef {
  /** Path under /public, e.g. /placeholders/project-northline-cover.svg */
  src: string;
  alt: string;
}

export interface Result {
  value: number;
  /** Text appended to the number, e.g. "%", "+", "x". */
  suffix?: string;
  label: string;
}

export interface GalleryImage extends ImageRef {
  /** "full" spans the container, "half" sits in a 2-up row. */
  layout: "full" | "half";
}

export interface Project {
  slug: string;
  name: string;
  client: string;
  year: number;
  role: string;
  services: Discipline[];
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  results: Result[];
  cover: ImageRef;
  gallery: GalleryImage[];
}

export type JournalBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string }
  | { type: "list"; items: string[] };

export interface JournalPost {
  slug: string;
  title: string;
  category: string;
  year: number;
  excerpt: string;
  body: JournalBlock[];
  cover: ImageRef;
}

export interface Service {
  slug: string;
  /** "01" to "04". */
  index: string;
  title: Discipline;
  description: string;
  deliverables: string[];
  /** Background colour of the stacking card. */
  tone: "surface" | "charcoal" | "soft" | "lime";
  /** Abstract shape rendered in the card. */
  shape: "rings" | "split" | "grid" | "pills";
}

export interface TeamMember {
  name: string;
  role: string;
  portrait: ImageRef;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Social {
  label: string;
  href: string;
}
