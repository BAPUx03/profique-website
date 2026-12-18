import { cut, folder } from "./art";
import type { Film, LogoEntry, Pack } from "./types";

/* What the category sections on /work show. Films live in public/work/films as <id>.mp4, <id>-loop.mp4 and <id>.webp. */

export const films: (Film & { project: string })[] = [
  { id: "revolt-ad", title: "Unleash the power", client: "Revolt", format: "landscape", project: "revolt" },
  { id: "dhaasu-ad", title: "A delicious treat", client: "Dhaasu", format: "landscape", project: "dhaasu" },
  { id: "frylo-ad", title: "Crunching across continents", client: "Frylo", format: "landscape", project: "frylo-gol-mol" },
  { id: "dhaasu-rakhi", title: "The Rakhi surprise", client: "Dhaasu", format: "portrait", project: "dhaasu" },
  { id: "frylo-ganesh", title: "Bappa ka aashirwad", client: "Frylo", format: "portrait", project: "frylo-gol-mol" },
  { id: "golmol-navratri", title: "Navratri loading", client: "Frylo Gol Mol", format: "portrait", project: "frylo-gol-mol" },
];

const [gulak, ketchup] = folder("dhaasupack", "Dhaasu packaging");

export const packs: Pack[] = [
  { ...cut("pb-pouch-blue", "Pick & Bite makhana pouch in yellow and cobalt"), name: "Makhana pouch", brand: "Pick & Bite", background: "#1746c4" },
  { ...cut("krinks-korean", "Krinks Crix Wrix Korean Chilli pack"), name: "Crix Wrix, Korean Chilli", brand: "Krinks", background: "#ffc21a" },
  { ...gulak, name: "Magic Gulak", brand: "Dhaasu", background: "#ff5a00", flat: true },
  { ...cut("pb-ragi", "Pick & Bite ragi chips pouch, concept one"), name: "Ragi chips, concept one", brand: "Pick & Bite", background: "#5b2bb0" },
  { ...cut("krinks-farali-black", "Krinks Farali Crunch pack in black"), name: "Farali Crunch, black", brand: "Krinks", background: "#e8e1d0" },
  { ...cut("pb-can-green", "Pick & Bite mini khakhra canister in yellow and teal"), name: "Mini khakhra canister", brand: "Pick & Bite", background: "#0b5d55" },
  { ...cut("krinks-onion", "Krinks Crix Wrix Cream and Onion pack"), name: "Crix Wrix, Cream & Onion", brand: "Krinks", background: "#5a2596" },
  { ...ketchup, name: "Ketchup Katori", brand: "Dhaasu", background: "#e0201b", flat: true },
  { ...cut("pb-pouch-violet", "Pick & Bite makhana pouch in mango and violet"), name: "Makhana, violet option", brand: "Pick & Bite", background: "#2c1250" },
  { ...cut("krinks-farali-blue", "Krinks Farali Crunch pack in blue"), name: "Farali Crunch, blue", brand: "Krinks", background: "#9bd0ee" },
  { ...cut("krinks-tomato", "Krinks Crix Wrix Tangy Tomato pack"), name: "Crix Wrix, Tangy Tomato", brand: "Krinks", background: "#173f2a" },
  { ...cut("krinks-farali-red", "Krinks Farali Crunch pack in red"), name: "Farali Crunch, red", brand: "Krinks", background: "#f6b6a6" },
];

export const logos: LogoEntry[] = [
  { ...cut("sky-logo", "Sky Choice International logo"), name: "Sky Choice International", note: "A world map folded into a paper plane, for people starting a life abroad.", background: "#ffffff", href: "/work/sky-choice" },
  { ...cut("pb-logo", "Pick & Bite logo with a bear in sunglasses"), name: "Pick & Bite", note: "A choosy bear in amber glasses. He only keeps snacks worth coming back to.", background: "#ff7a32", href: "/work/pick-and-bite" },
  { ...cut("jupi-logo-1", "Jupi Food logo, Together Smile concept"), name: "Jupi Food", note: "Two forms for two brothers, joined in one shared smile.", background: "#fff0cf", href: "/work/jupi-food" },
  { ...cut("jhatpat-logo", "Jhatpat Tadka logo"), name: "Jhatpat Tadka", note: "Two initials, a chef’s hat and a spoon of masala in a single signature.", background: "#f8f3ef", href: "/work/jhatpat-tadka" },
  { ...cut("jupi-logo-2", "Jupi Food logo, Classic Wordmark concept"), name: "Jupi Food, concept two", note: "A confident classic with a golden curve that smiles underneath.", background: "#fbe3e1", href: "/work/jupi-food" },
  { ...cut("jmj-logo", "JMJ Logistics logo"), name: "JMJ Logistics", note: "A globe, an open road and a moving truck inside one strong word.", background: "#ffffff" },
];
