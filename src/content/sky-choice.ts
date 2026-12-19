import { cut } from "./art";
import type { BrandStory, SizedImage } from "./types";

/* Everything here comes from the studio's four Sky Choice concept sheets and the final logo file. */

const NAVY = "#0b2867";
const BLUE = "#1746c4";

const tile = (name: string, alt: string): SizedImage => ({ src: `/work/sky-story/${name}.webp`, alt: `Sky Choice logo idea: ${alt}`, width: 640, height: 480 });
const part = (name: string, alt: string): SizedImage => ({ src: `/work/sky-story/${name}.webp`, alt, width: 900, height: 524 });

const step = (number: number, alt: string): SizedImage => ({ src: `/work/sky-story/step-${number}.webp`, alt, width: 1200, height: 900 });

const idea = (file: string, background: string, name: string, text: string) => ({ name, text, background, image: tile(file, name), fill: true });

export const skyStory: BrandStory = {
  theme: { main: "#bcd3ff", ink: NAVY, paper: "#eef4ff", frame: "card" },
  title: "The world, folded to fly",
  intro:
    "Sky Choice International helps people go abroad: visa consultancy, trip planning, hotel bookings and holiday packages. The logo had to feel like the moment a plan becomes a journey. So we started the way every journey starts: with a sheet of paper.",
  logo: cut("sky-logo", "Sky Choice International logo: a world map folded into a paper plane beside the name"),
  chapters: [
    {
      title: "First, the drawing.",
      text: "A pencil, a grid and a paper plane. Three folded shapes, drawn until the sheet seemed to lift by itself.",
      line: "A few lines, and it already wants to fly.",
      image: step(1, "Pencil drawing of a paper plane on grid paper"),
    },
    {
      title: "Then, the idea.",
      text: "What does the plane carry? The world. We drew the continents onto the wing and bent them along the fold, so the map and the plane became one object.",
      line: "The map is not next to the plane. It is the plane.",
      image: step(2, "The paper plane drawing with the world map on its wing"),
    },
    {
      title: "And then, the logo.",
      text: "We took away the pencil marks and kept one colour. The shape still works at the size of a stamp, and the name beside it stands wide and calm.",
      line: "Ready for take-off.",
      image: step(3, "The finished Sky Choice mark in white on blue"),
    },
  ],
  build: {
    title: "One map. One fold. One plane.",
    text: "The final logo is called Atlas Fold. It joins two things everyone knows, so it needs no explanation in any language.",
    parts: [
      { name: "The world", text: "A map, for every place people dream of going.", image: part("map", "World map cut to the shape of a wing") },
      { name: "The paper plane", text: "A folded sheet, for a plan that is ready to move. The fold in the tail also keeps it light.", image: part("plane", "Paper plane in solid navy") },
      { name: "Atlas Fold", text: "The map becomes the wing. Travel, planning and lightness in one shape.", image: part("mark", "The Sky Choice mark: a paper plane with the world map on its wing") },
    ],
  },
  guide: {
    title: "The brand guide.",
    text: "A small set of rules that keeps Sky Choice looking like itself, from an office sign to a profile picture.",
    versions: [
      { name: "Navy on white", text: "The main version, for letters, forms and the website.", background: "#ffffff" },
      { name: "White on navy", text: "For signs, covers and anything formal.", background: NAVY, light: true },
      { name: "White on sky blue", text: "For posts, banners and campaigns.", background: BLUE, light: true },
    ],
    colours: [
      { name: "Navy", hex: "#0B2867", text: "Trust. The colour of the logo and the headlines." },
      { name: "Sky blue", hex: "#1746C4", text: "Energy. For backgrounds and campaigns." },
      { name: "White", hex: "#FFFFFF", text: "Open space. It lets the plane fly." },
    ],
    type: { name: "Syne Bold", text: "Wide, open letters that feel modern and stay easy to read on a sign. INTERNATIONAL sits underneath in small, widely spaced capitals." },
  },
  options: {
    title: "Other lines we followed.",
    text: "A good drawing needs a few detours. Every idea here starts from one clear thought about leaving home and arriving somewhere new, and each one has its own lettering.",
    items: [
      idea("junction", "#1646c4", "Choice Junction", "Two directions meet in the letter S, a signpost for the decision ahead. Set in Outfit SemiBold."),
      idea("window", "#ffffff", "Window Seat", "A sunrise sits inside the cabin window, and the same view opens in the letter o. Set in Bricolage Grotesque Bold."),
      idea("offer", "#102c6b", "Offer Letter", "Three steps rise from an open envelope. An offer letter becomes a way forward. Set in Literata SemiBold."),
      idea("world", "#1647bd", "SC World", "The initials hold the globe while a plane circles it. Set in Space Grotesk Bold."),
      idea("visa", "#144cd7", "Open Visa", "An open passport with the world on its pages and a plane in the middle. Set in DM Serif Display Italic."),
      idea("routebook", "#ffffff", "Routebook", "An S-shaped route crosses a folded map. Every stop has a place in the plan. Set in Sora SemiBold."),
    ],
  },
};
