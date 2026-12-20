/**
 * Content types. Components only depend on these shapes, so a CMS (Sanity) can later
 * replace the typed local files without touching any component.
 */

/** The categories visitors can browse. A project can sit in more than one. */
export type WorkCategory = "Packaging" | "Posters" | "Logo design" | "Films" | "Websites";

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
  /** Colour of the pattern. */
  ink: string;
  pattern: "rays" | "rings";
  /** Cut-out packs and marks. Poster campaigns show their posters instead. */
  items?: SceneItem[];
}

export interface Film {
  id: string;
  title: string;
  client: string;
  format: "landscape" | "portrait";
}

/** The world behind a brand the studio built, told in the brand's own colours. */
export interface BrandStory {
  theme: { main: string; ink: string; paper: string; frame: "arch" | "card" };
  title: string;
  /** The client's own brand line. */
  tagline?: string;
  intro: string;
  logo: SizedImage;
  /** Finished pack: the flat label is shown as it is and wrapped around a turning tub. */
  packaging?: { title: string; text: string; label: SizedImage; tubAlt: string; details: { name: string; text: string }[] };
  chapters: { title: string; text: string; line: string; image: SizedImage }[];
  /** How the logo is put together: part + part = mark. */
  build?: { title: string; text: string; parts: { name: string; text: string; image?: SizedImage; viewBox?: string; shapes?: { d: string; fill: string }[] }[] };
  /** Logo versions, colours and lettering. */
  guide?: {
    title: string;
    text: string;
    versions: { name: string; text: string; background: string; light?: boolean }[];
    colours: { name: string; hex: string; text: string }[];
    type: { name: string; text: string };
  };
  /** Logo directions that were explored. */
  options?: { title: string; text: string; items: { name: string; text: string; image: SizedImage; background: string; /** The picture covers its whole tile. */ fill?: boolean }[] };
  mascot?: { title: string; text: string; poses: { name: string; text: string; image: SizedImage }[] };
  voice?: { title: string; lines: { name: string; quote: string; text: string }[] };
  /** Where the work stands today. */
  now?: { title: string; text: string };
}

/** One step of a project: a title, a few words and the pieces that belong together. */
export interface FlowPart {
  title: string;
  text: string;
  images: SizedImage[];
  /** "grid" for pieces of one size, "wide" for landscape pages. */
  layout: "grid" | "wide";
}

/** One product line on the stage of a brand banner. */
export interface Act {
  name: string;
  line: string;
  background: string;
  ink: string;
  pattern: "rays" | "rings";
  items: SizedImage[];
}

/** Screenshots of a website, for the browser and the phone. */
export interface WebShots {
  desktop: string;
  phone: string;
  /** Shown in the address bar. */
  address: string;
  /** Link to the live site, when it is live under its own name. */
  url?: string;
  background: string;
  note: string;
  /** Set when the phone shows an app. Its icon opens the scene, and the page links to the stores. */
  app?: { icon: string; ios: string; android: string };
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
  /** The story behind the brand, in a few short lines. */
  tale: string[];
  /** Product lines that take turns in the banner. */
  acts?: Act[];
  /** Set when the studio made posters or films but not the pack or logo. The posters then lead the page, and brand colours are left out. */
  posters?: SizedImage[];
  /** Set when the studio built the whole brand. It gets its own animated banner and a story section. */
  story?: BrandStory;
  /** Everything made for the brand, in order: packs and identity first, then posters. */
  flow: FlowPart[];
  /** All pieces of the flow in one list. */
  gallery: SizedImage[];
}

export interface Pack extends SizedImage {
  name: string;
  brand: string;
  background: string;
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
