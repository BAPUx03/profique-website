/**
 * Content types. Components only depend on these shapes, so a CMS (Sanity) can later
 * replace the typed local files without touching any component.
 */

/** The categories visitors can browse. A project can sit in more than one. */
export type WorkCategory = "Packaging" | "Posters" | "Logo design" | "Films";

export interface ImageRef {
  /** Path under /public, e.g. /work/krinks/01.webp */
  src: string;
  alt: string;
}

export interface SizedImage extends ImageRef {
  width: number;
  height: number;
}

export interface SceneItem extends SizedImage {
  /** Centre of the item, percent of the scene width. */
  x: number;
  /** Centre on phones. Items without it are left out there. */
  mobileX?: number;
  /** Distance from the bottom edge, percent of the scene height. */
  bottom: number;
  /** Item height, percent of the scene height. */
  size: number;
  rotate: number;
  /** 0 stays still, 2 moves most. */
  depth: number;
}

/** A wide animated picture built from the client's own packs and marks. */
export interface Scene {
  background: string;
  /** Colour of the pattern and the big word behind the packs. */
  ink: string;
  /** Leave it out when the packs would cover most of it. */
  word?: string;
  pattern: "rays" | "rings";
  items: SceneItem[];
}

export interface Film {
  id: string;
  title: string;
  client: string;
  format: "landscape" | "portrait";
}

export interface Project {
  slug: string;
  name: string;
  client: string;
  year: number;
  industry: string;
  role: string;
  services: WorkCategory[];
  summary: string;
  challenge: string;
  approach: string;
  /** What was made. Add results here only when the client has confirmed them. */
  made: string;
  scene: Scene;
  /** "portrait" flows posters in columns, "wide" stacks landscape pages two by two. */
  galleryLayout: "portrait" | "wide";
  gallery: SizedImage[];
}

export interface Pack extends SizedImage {
  name: string;
  brand: string;
  background: string;
  /** Flat artwork fills its card, a cut-out pack floats in it. */
  flat?: boolean;
}

export interface LogoEntry extends SizedImage {
  name: string;
  note: string;
  background: string;
  href?: string;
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
  title: string;
  /** Work categories that show this service. */
  work: WorkCategory[];
  description: string;
  deliverables: string[];
  /** Background colour of the stacking card. */
  tone: "surface" | "charcoal" | "soft" | "lime";
  /** Abstract shape rendered in the card. */
  shape: "rings" | "split" | "grid" | "pills";
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Social {
  label: string;
  href: string;
}
