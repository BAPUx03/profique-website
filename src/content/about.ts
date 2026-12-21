import { cut, folder } from "./art";
import type { TitledText } from "./company";
import { projects } from "./projects";
import { reels } from "./reels";
import { films, packs } from "./showcase";
import type { SizedImage } from "./types";

/* Text of the About page. The numbers are counted from the work on this site, so they stay true when work is added. */

export const aboutIntro =
  "PROFIQUE is a brand and creative studio in India. We design logos, packaging, posters and films for brands that want to be noticed and remembered.";

export const aboutStatement =
  "A customer gives a pack a few seconds. Our job is to make those seconds count: one clear idea, carried from the logo to the pack, the poster and the film.";

export const aboutNumbers: { value: number; label: string }[] = [
  { value: projects.length, label: "Brands in our portfolio" },
  { value: packs.length, label: "Packs and pack concepts" },
  { value: projects.reduce((total, project) => total + project.gallery.length, 0), label: "Design pieces to explore" },
  { value: films.length + reels.length, label: "Films and reels" },
];

export const logoNotes: TitledText[] = [
  { title: "Two letters", text: "The p and the F come straight from our name." },
  { title: "One shape", text: "The p runs into the F without a break, so the mark is read in one look." },
  { title: "One loud colour", text: "Lime on black. Easy to spot, and hard to confuse with anyone else." },
];

export interface Offer extends TitledText {
  href: string;
  background: string;
  /** Left out where there is no finished work to show yet. */
  image?: SizedImage;
}

export const offers: Offer[] = [
  {
    title: "Logo & identity",
    text: "A mark, a story and a set of rules, so the brand looks the same everywhere.",
    href: "/services#identity",
    background: "#ff7a32",
    image: cut("pb-logo", "Pick & Bite logo with a bear in sunglasses"),
  },
  {
    title: "Packaging",
    text: "Packs that stand out on the shelf and make the flavour easy to find.",
    href: "/services#packaging",
    background: "#ffb53d",
    image: cut("dhaasu-cornpuff", "Dhaasu Cornpuff pack"),
  },
  {
    title: "Posters & films",
    text: "Launches, festivals and daily posts, each built on one strong idea.",
    href: "/services#campaigns",
    background: "#2c1250",
    image: folder("samrat", "Samrat Namkeen poster")[0],
  },
  {
    title: "Websites & growth",
    text: "Fast websites for phones first, with the basics that help people find you.",
    href: "/services#digital",
    background: "#171717",
  },
];

/** The studio in a few lines, for the facts beside the visiting card. */
export const studioFacts: { label: string; value: string }[] = [
  { label: "Who we are", value: "A brand and creative studio. Small on purpose, so the people you brief are the people who design." },
  { label: "Where", value: "Based in India. We work online with brands anywhere, and meet when the work needs it." },
  { label: "Who we work with", value: "Snack, namkeen, food and drinks brands first. Also travel, logistics, property and industry." },
  { label: "What we make", value: "Logos, brand stories, packaging, posters, films, reels, websites and PR." },
  { label: "How fast we reply", value: "Within 24 hours, on mail, call or WhatsApp." },
];
