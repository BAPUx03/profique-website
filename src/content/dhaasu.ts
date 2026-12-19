import { folder } from "./art";
import type { BrandStory, SizedImage } from "./types";

/* Dhaasu: mascot and logo from the brand's own files, lines taken from the packs and posters. */

const art = (name: string, width: number, height: number, alt: string): SizedImage => ({ src: `/work/dhaasu-story/${name}.webp`, alt, width, height });

export const dhaasuLogo = art("logo-red", 1400, 561, "Dhaasu logo: white letters on a red oval");
export const skater = art("skate", 859, 933, "The Dhaasu mascot, a squirrel in a red cap, jumping on a skateboard");

const posters = folder("dhaasu", "Dhaasu poster");
const packs = folder("dhaasunew", "Dhaasu packaging");
const namkeen = folder("dhaasunamkeen", "Dhaasu packaging");

export const dhaasuStory: BrandStory = {
  theme: { main: "#ffd400", ink: "#1d2f66", paper: "#fff6d6", frame: "card" },
  title: "Snack first. Then play.",
  tagline: "A delicious treat",
  intro: "A pack of Dhaasu is a snack and a small surprise. So we designed the range like a game: one strong colour for every flavour, a character on the front and a poster you want to play.",
  logo: dhaasuLogo,
  chapters: [
    {
      title: "Every pack is a small world.",
      text: "A gulak full of coins, a road for fast cars, a smiley in many moods. Each pack in the fryums range starts with something children already love, and gives it one strong colour.",
      line: "You can ask for it without knowing the name.",
      image: packs[0],
    },
    {
      title: "The gift is the hero.",
      text: "Many packs hide a small free gift. We brought it to the front of the design and the posters. Lucky Draw became a claw machine, because everyone knows the feeling of almost winning.",
      line: "Open it for the snack. Remember it for the surprise.",
      image: posters[0],
    },
    {
      title: "The classics get a label too.",
      text: "Ratlami Sev, Bhujia, Mung Dal and nine more. The namkeen side speaks to the whole family, so it is calmer: a full bowl, a clear name and a strong colour for every taste.",
      line: "Same brand, grown-up manners.",
      image: namkeen[0],
    },
    {
      title: "Every poster is a game.",
      text: "A treasure maze for Jalpari, a bowling lane for Cornpuff, a jigsaw, a hopscotch. Each poster takes a game people already know and puts the pack in the middle of it.",
      line: "You understand it before you read it.",
      image: posters[1],
    },
  ],
  mascot: {
    title: "Meet the squirrel in the red cap.",
    text: "Quick, curious and always hungry. He wears the red of the logo and never sits still, and he brings the same energy to every pack and poster he is on.",
    poses: [
      { name: "He skates", text: "For fun, speed and everyday energy.", image: skater },
      { name: "He rides", text: "For new places and new flavours.", image: art("bike", 1054, 1171, "The Dhaasu mascot on a red motorbike") },
      { name: "He snacks", text: "For big flavour, like a whole block of cheese.", image: art("cheese", 970, 918, "The Dhaasu mascot hugging a block of cheese with chips flying around him") },
    ],
  },
  voice: {
    title: "Say it the way people talk.",
    lines: [
      { name: "Snack Sticks", quote: "Seeti bajake", text: "The free whistle turns into the line on the pack." },
      { name: "Jalpari FunRolls", quote: "Khaao Fryums, paao jewellery", text: "The snack and the gift in four words." },
      { name: "Tall posters", quote: "Crunch ka volume full", text: "Short Hinglish lines with attitude." },
    ],
  },
};
