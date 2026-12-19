import { cut } from "./art";
import { dhaasuLogo } from "./dhaasu";
import type { Film, LogoEntry, Pack } from "./types";

/* What the category sections on /work show. Films live in public/work/films as <id>.mp4, <id>-loop.mp4 and <id>.webp. */

export const films: (Film & { project: string })[] = [
  { id: "revolt-charge", title: "Back to 100%", client: "Revolt Energy", format: "landscape", project: "revolt" },
  { id: "revolt-ad", title: "Unleash the power", client: "Revolt", format: "landscape", project: "revolt" },
  { id: "dhaasu-ad", title: "A delicious treat", client: "Dhaasu", format: "landscape", project: "dhaasu" },
  { id: "frylo-ad", title: "Crunching across continents", client: "Frylo", format: "landscape", project: "frylo-gol-mol" },
  { id: "dhaasu-rakhi", title: "The Rakhi surprise", client: "Dhaasu", format: "portrait", project: "dhaasu" },
  { id: "frylo-ganesh", title: "Bappa ka aashirwad", client: "Frylo", format: "portrait", project: "frylo-gol-mol" },
  { id: "golmol-navratri", title: "Navratri loading", client: "Frylo Gol Mol", format: "portrait", project: "frylo-gol-mol" },
];

export const packs: Pack[] = [
  { ...cut("pb-tub", "Pick & Bite mini khakhra tub with the Khakhra on Repeat label"), name: "Khakhra on Repeat", brand: "Pick & Bite", background: "#fff1d6" },
  { ...cut("pb-can-blue", "Pick & Bite mini khakhra canister in cobalt"), name: "Mini khakhra, cobalt option", brand: "Pick & Bite", background: "#ffc21a" },
  { ...cut("pb-pouch-blue", "Pick & Bite makhana pouch in yellow and cobalt"), name: "Makhana, cobalt option", brand: "Pick & Bite", background: "#1746c4" },
  { ...cut("pb-can-green", "Pick & Bite mini khakhra canister in yellow and teal"), name: "Mini khakhra, teal option", brand: "Pick & Bite", background: "#0b5d55" },
  { ...cut("pb-ragi", "Pick & Bite ragi chips pouch, concept one"), name: "Ragi chips", brand: "Pick & Bite", background: "#5b2bb0" },
  { ...cut("pb-pouch-green", "Pick & Bite makhana pouch in teal and yellow"), name: "Makhana, teal option", brand: "Pick & Bite", background: "#ffe7b3" },
  { ...cut("pb-pouch-violet", "Pick & Bite makhana pouch in mango and violet"), name: "Makhana, violet option", brand: "Pick & Bite", background: "#2c1250" },
  { ...cut("dhaasu-gulak", "Dhaasu Magic Gulak pack"), name: "Magic Gulak", brand: "Dhaasu", background: "#ffd400" },
  { ...cut("dhaasu-katori", "Dhaasu Ketchup Katori pack"), name: "Ketchup Katori", brand: "Dhaasu", background: "#ffe7b3" },
  { ...cut("dhaasu-mood", "Dhaasu Mood Masti pack"), name: "Mood Masti", brand: "Dhaasu", background: "#b7ec1f" },
  { ...cut("dhaasu-wheels", "Dhaasu Wheels pack"), name: "Wheels", brand: "Dhaasu", background: "#ff8a1f" },
  { ...cut("dhaasu-sawari", "Dhaasu Sawari pack"), name: "Sawari", brand: "Dhaasu", background: "#ffb53d" },
  { ...cut("dhaasu-cornpuff", "Dhaasu Cornpuff pack"), name: "Cornpuff", brand: "Dhaasu", background: "#ffb53d" },
  { ...cut("dhaasu-jalpari", "Dhaasu Jalpari FunRolls pack"), name: "Jalpari FunRolls", brand: "Dhaasu", background: "#ffd1e6" },
  { ...cut("dhaasu-sticks", "Dhaasu Snack Sticks pack"), name: "Snack Sticks", brand: "Dhaasu", background: "#ffd400" },
  { ...cut("dhaasu-tubes", "Dhaasu First Class Tubes pack"), name: "First Class Tubes", brand: "Dhaasu", background: "#2f6fd6" },
  { ...cut("dhaasu-chilli", "Dhaasu Chilli Biscuit pack"), name: "Chilli Biscuit", brand: "Dhaasu", background: "#f0483e" },
  { ...cut("dhaasu-pasta", "Dhaasu Pasta Ka Time pack"), name: "Pasta Ka Time", brand: "Dhaasu", background: "#1f9d63" },
  { ...cut("dhaasu-ratlami", "Dhaasu Ratlami Sev pack"), name: "Ratlami Sev", brand: "Dhaasu", background: "#ffd400" },
  { ...cut("dhaasu-bhujia", "Dhaasu Bhujia Sev pack"), name: "Bhujia Sev", brand: "Dhaasu", background: "#ffe7b3" },
  { ...cut("dhaasu-mung", "Dhaasu Mung Dal pack"), name: "Mung Dal", brand: "Dhaasu", background: "#ff8a1f" },
  { ...cut("dhaasu-mamra", "Dhaasu Masala Sev Murmura pack"), name: "Masala Sev Murmura", brand: "Dhaasu", background: "#7ac943" },
  { ...cut("krinks-tomato", "Krinks Crix Wrix, Tangy Tomato pack"), name: "Crix Wrix, Tangy Tomato", brand: "Krinks", background: "#ffc21a" },
  { ...cut("krinks-korean", "Krinks Crix Wrix, Korean Chilli pack"), name: "Crix Wrix, Korean Chilli", brand: "Krinks", background: "#ff8a1f" },
  { ...cut("krinks-onion", "Krinks Crix Wrix, Cream and Onion pack"), name: "Crix Wrix, Cream & Onion", brand: "Krinks", background: "#4b2a86" },
  { ...cut("krinks-farali-blue", "Krinks Farali Crunch, Rock Salt pack"), name: "Farali Crunch, Rock Salt", brand: "Krinks", background: "#ffe11a" },
  { ...cut("krinks-farali-black", "Krinks Farali Crunch, Pepper pack"), name: "Farali Crunch, Pepper", brand: "Krinks", background: "#ff5a3c" },
  { ...cut("krinks-farali-red", "Krinks Farali Crunch, Chilly pack"), name: "Farali Crunch, Chilly", brand: "Krinks", background: "#4b2a86" },
  { ...cut("sohar-violet", "Krinks Sohar Chips, route one pack"), name: "Sohar Chips, route one", brand: "Krinks", background: "#f3ebd3" },
  { ...cut("sohar-sky", "Krinks Sohar Chips, Salted pack"), name: "Sohar Chips, Salted", brand: "Krinks", background: "#1c5fa8" },
  { ...cut("sohar-cream", "Krinks Sohar Chips, route two pack"), name: "Sohar Chips, route two", brand: "Krinks", background: "#ff8a1f" },
  { ...cut("revolt-energy", "Revolt Revolt Energy pack"), name: "Revolt Energy", brand: "Revolt", background: "#5a1fb0" },
  { ...cut("revolt-red", "Revolt Red Drink pack"), name: "Red Drink", brand: "Revolt", background: "#ffd400" },
  { ...cut("frylo-tyfoonz-3d", "Frylo Tyfoonz 3D pack"), name: "Tyfoonz 3D", brand: "Frylo", background: "#e1141e" },
  { ...cut("frylo-tyfoonz-classic", "Frylo Tyfoonz pack"), name: "Tyfoonz", brand: "Frylo", background: "#4e9f2f" },
  { ...cut("lagajjar-box", "La Gajjar Diwali sweet box pack"), name: "Diwali sweet box", brand: "La Gajjar", background: "#ffc0cb" },
  { ...cut("nafed-range", "Nafed Namkeen range, proposal pack"), name: "Namkeen range, proposal", brand: "Nafed", background: "#ffe8b0" },
];

export const logos: LogoEntry[] = [
  { ...cut("sky-logo", "Sky Choice International logo"), name: "Sky Choice International", note: "A world map folded into a paper plane, for people starting a life abroad.", background: "#ffffff", href: "/work/sky-choice" },
  { ...cut("gulaloo-word", "Gulaloo logo in pink bouncing letters"), name: "Gulaloo", note: "Gulal with a laugh at the end. Letters that bounce like people having fun.", background: "#fecd3f", href: "/work/gulaloo" },
  { ...dhaasuLogo, name: "Dhaasu", note: "Big white letters that lean forward, on a red oval you can see across the road.", background: "#ffd400", href: "/work/dhaasu" },
  { ...cut("pb-logo", "Pick & Bite logo with a bear in sunglasses"), name: "Pick & Bite", note: "A choosy bear in amber glasses. He only keeps snacks worth coming back to.", background: "#ff7a32", href: "/work/pick-and-bite" },
  { ...cut("jupi-logo-1", "Jupi Food logo, Together Smile concept"), name: "Jupi Food", note: "Two forms for two brothers, joined in one shared smile.", background: "#fff0cf", href: "/work/jupi-food" },
  { ...cut("jhatpat-logo", "Jhatpat Tadka logo"), name: "Jhatpat Tadka", note: "Two initials, a chef’s hat and a spoon of masala in a single signature.", background: "#f8f3ef", href: "/work/jhatpat-tadka" },
  { ...cut("jupi-logo-2", "Jupi Food logo, Classic Wordmark concept"), name: "Jupi Food, concept two", note: "A confident classic with a golden curve that smiles underneath.", background: "#fbe3e1", href: "/work/jupi-food" },
  { ...cut("jmj-logo", "JMJ Logistics logo"), name: "JMJ Logistics", note: "A globe, an open road and a moving truck inside one strong word.", background: "#ffffff", href: "/work/jmj-logistics" },
];
