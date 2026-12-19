import { cut } from "./art";
import mark from "./jupi-mark.json";
import type { BrandStory } from "./types";

/* Words and drawings come from the studio's own "Jupi Food, brand story and identity" presentation. */

const MANGO = "#ffb52e";
const MULBERRY = "#551c46";

const drawing = (number: number, width: number, height: number, alt: string) => ({ src: `/work/jupi-story/0${number}.webp`, alt, width, height });

/** A round-ended bar with a head above it: one founder. */
const founder = (x: number, head: number, top: number) =>
  `M${x} ${head}a36 36 0 1 0 72 0a36 36 0 1 0 -72 0ZM${x} ${top + 36}a36 36 0 0 1 72 0V516a36 36 0 0 1 -72 0Z`;

const face = [...mark.eyes, mark.smile].map((d) => ({ d, fill: MULBERRY }));

export const jupiStory: BrandStory = {
  theme: { main: MANGO, ink: MULBERRY, paper: "#fff3dc", frame: "card" },
  title: "Built together",
  tagline: "Swaad jo apna lage",
  intro: "Two founders who knew packaging machinery wanted a food brand of their own. We are building that brand with them, from the story to the smile in the logo.",
  logo: cut("jupi-logo-1", "Jupi Food logo: a mango-coloured smile beside the name"),
  chapters: [
    {
      title: "A working beginning.",
      text: "The story starts at a workbench, learning a trade by hand.",
      line: "A belief that nothing is impossible.",
      image: drawing(1, 682, 585, "Drawing of a worker at a bench with tools"),
    },
    {
      title: "A business built together.",
      text: "Two brothers moved into packaging machinery and built that business side by side.",
      line: "Two brothers. One business.",
      image: drawing(2, 691, 543, "Drawing of two people at a packaging machine"),
    },
    {
      title: "A new chapter in food.",
      text: "Then they wanted to enter FMCG with a brand of their own. Jupi Food is that next step, made for everyday moments of sharing.",
      line: "Good company. Everyday moments.",
      image: drawing(3, 666, 538, "Drawing of two people sharing a bowl under a smile"),
    },
  ],
  build: {
    title: "Two beginnings. One shared smile.",
    text: "The logo is the partnership. Two forms stand for the two founders. They come together in one welcoming face, a sign of belonging.",
    parts: [
      {
        name: "Two founders",
        text: "Two simple figures, standing next to each other.",
        viewBox: "192 250 240 320",
        shapes: [
          { d: founder(232, 345, 396), fill: MANGO },
          { d: founder(320, 305, 356), fill: MANGO },
        ],
      },
      { name: "A shared smile", text: "What happens when good company sits down to eat.", viewBox: "172 270 280 290", shapes: face },
      { name: "The Jupi mark", text: "One friendly sign, simple enough to stand alone.", viewBox: "172 270 280 290", shapes: [{ d: mark.mark, fill: MANGO }, ...face] },
    ],
  },
  options: {
    title: "Three ways to say it.",
    text: "We drew three complete directions for the same promise. Each has its own logo, colours, type, pattern and signage.",
    items: [
      { name: "Together Smile", text: "Leads with the founders. Mango and mulberry feel warm and close.", image: cut("jupi-logo-1", "Together Smile logo"), background: "#f3e6ee" },
      { name: "Classic Wordmark", text: "Leads with the name. A strong initial and a warm golden curve give it a classic, familiar character.", image: cut("jupi-logo-2", "Classic Wordmark logo"), background: "#fbe3e1" },
      { name: "Jupi & Juppu", text: "Leads with a friend. Juppu the mascot waves you in, wearing a blue bandana.", image: cut("jupi-logo-3", "Jupi and Juppu logo with the mascot"), background: "#e4ecff" },
    ],
  },
  now: {
    title: "The logo and brand design are ready.",
    text: "That is the work you see here. Next, we help Jupi Food with its branding, marketing and sales.",
  },
};
