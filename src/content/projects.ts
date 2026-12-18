import { cut, folder, type CutName } from "./art";
import type { Project, SceneItem } from "./types";

/*
 * Stories come from the studio's own portfolio, brand story and guideline PDFs.
 * No sales or growth figures are claimed. Add them only when the client confirms them.
 */

/** name, x, bottom, size, rotate, depth, x on phones */
type Placement = [CutName, number, number, number, number, number, number?];

const place = (items: Placement[]): SceneItem[] =>
  items.map(([name, x, bottom, size, rotate, depth, mobileX]) => ({ ...cut(name), x, bottom, size, rotate, depth, mobileX }));

export const projects: Project[] = [
  {
    slug: "krinks",
    name: "Krinks Originals",
    client: "Krinks Originals",
    year: 2026,
    industry: "Snacks, international",
    role: "Posters, packaging",
    services: ["Posters", "Packaging"],
    summary: "A snack range with a poster for every mood, and a pack that always stays the hero.",
    challenge:
      "Krinks speaks to buyers in India, the Gulf and beyond. The range needed a clearer structure and a consistent look that feels ready for export.",
    approach:
      "We gave each product line its own world. Farali Crunch gets flat colour and one sharp visual joke: a front page, a lock, a missing drop of palm oil. The namkeen range borrows from kites, chessboards and palace halls. The pack never changes, so every poster still reads as Krinks.",
    made: "A poster series for Farali Crunch and the namkeen range, shown with the Crix Wrix and Farali Crunch packs.",
    scene: {
      background: "linear-gradient(115deg, #ffd23a 0%, #ffb300 100%)",
      ink: "#5a2596",
      pattern: "rays",
      items: place([
        ["krinks-farali-blue", 13, 12, 54, -12, 0.7],
        ["krinks-farali-red", 87, 12, 54, 12, 0.7],
        ["krinks-onion", 31, 3, 72, -7, 1.2, 14],
        ["krinks-tomato", 69, 3, 72, 7, 1.2, 86],
        ["krinks-korean", 50, -4, 90, 0, 1.8, 50],
      ]),
    },
    galleryLayout: "portrait",
    gallery: folder("krinks", "Krinks poster"),
  },
  {
    slug: "samrat-namkeen",
    name: "Samrat Namkeen",
    client: "Samrat Namkeen",
    year: 2026,
    industry: "Namkeen and snacks",
    role: "Poster campaign",
    services: ["Posters"],
    summary: "Twenty posters that cast namkeen packs as film stars.",
    challenge:
      "The range is wide and every pack has its own taste. The posters had to give each one a character people would remember.",
    approach:
      "We treated the line-up like a film cast. Lines from popular Hindi songs set the mood, and one simple prop does the acting: a moustache for Bikaneri Sev, sunglasses for Soya Chips, a sound wave made of sev for Ratlami Hot.",
    made: "A twenty-poster campaign. Each poster has one pack, one colour and one idea, with group posters that bring the full cast together.",
    scene: {
      background: "linear-gradient(115deg, #ffe7b3 0%, #ffc857 100%)",
      ink: "#b3141b",
      pattern: "rays",
      items: place([
        ["samrat-papdi", 11, 10, 56, -11, 0.7],
        ["samrat-khatta", 89, 10, 56, 9, 0.7],
        ["samrat-soya", 27, 5, 70, -6, 1.1, 14],
        ["samrat-ratlami", 73, 5, 70, 6, 1.1, 86],
        ["samrat-chips", 43, -3, 84, -3, 1.6, 50],
        ["samrat-bikaneri", 59, -3, 84, 4, 1.7],
      ]),
    },
    galleryLayout: "portrait",
    gallery: folder("samrat", "Samrat poster"),
  },
  {
    slug: "frylo-gol-mol",
    name: "Frylo Gol Mol",
    client: "Frylo, La Gajjar Group",
    year: 2026,
    industry: "Ready-to-fry snacks",
    role: "Posters, films",
    services: ["Posters", "Films"],
    summary: "A round papad goes to space, plays football and surfs.",
    challenge:
      "Frylo has made snacks since 1979. That legacy needed to feel current and work for international audiences without losing its Indian food character.",
    approach:
      "The product is a perfect golden ball, so we made it the character. It walks on the moon, drives a race car and runs a DJ set. A quieter Hindi series keeps the everyday side: tea, family, and one more bite.",
    made: "Two poster worlds, one playful and one homely, plus festive films and a brand film about the factory and its exports.",
    scene: {
      background: "radial-gradient(circle at 70% 130%, #1d5a94 0%, #0b1430 55%, #060a1c 100%)",
      ink: "#ff8a1f",
      word: "GOL MOL",
      pattern: "rings",
      items: place([
        ["golmol-ball", 10, 58, 20, 0, 0.5],
        ["golmol-ball", 22, 14, 36, 0, 1.5, 12],
        ["golmol-ball", 36, 66, 12, 0, 0.3, 24],
        ["frylo-tyfoonz", 72, 4, 66, 9, 1.1],
        ["golmol-ball", 89, 50, 26, 0, 1.8, 90],
        ["golmol-ball", 62, 74, 9, 0, 0.3, 74],
        ["frylo-golmol", 47, 0, 88, -6, 1.4, 52],
      ]),
    },
    galleryLayout: "portrait",
    gallery: folder("golmol", "Gol Mol poster"),
  },
  {
    slug: "dhaasu",
    name: "Dhaasu",
    client: "Dhaasu Snacks & Namkeen, La Gajjar Group",
    year: 2026,
    industry: "Snacks for young buyers",
    role: "Posters, packaging, films",
    services: ["Posters", "Packaging", "Films"],
    summary: "The free gift became the hero, and every poster became a game.",
    challenge:
      "Product-only promotion was hiding the strongest offer. What really catches attention is the free gift inside the pack.",
    approach:
      "We moved to gift-first communication with bright pop colour. Each flavour became a game: a claw machine for Lucky Draw, a treasure maze for Jalpari, a bowling lane for Cornpuff. Bolder portrait posters speak to older teens.",
    made: "A poster system across the range, films for launch and festivals, and pack artwork for Magic Gulak and Ketchup Katori.",
    scene: {
      background: "linear-gradient(115deg, #f7262d 0%, #c20f3a 100%)",
      ink: "#ffd400",
      pattern: "rays",
      items: place([
        ["dhaasu-pasta", 10, 10, 54, -12, 0.7],
        ["dhaasu-khichdi", 90, 10, 54, 12, 0.7],
        ["dhaasu-sticks", 25, 5, 68, -8, 1.1, 14],
        ["dhaasu-cornpuff", 75, 5, 68, 8, 1.1, 86],
        ["dhaasu-tubes", 41, -2, 82, -4, 1.6],
        ["dhaasu-jalpari", 58, -2, 84, 4, 1.8, 50],
      ]),
    },
    galleryLayout: "portrait",
    gallery: [...folder("dhaasupack", "Dhaasu packaging"), ...folder("dhaasu", "Dhaasu poster")],
  },
  {
    slug: "revolt",
    name: "Revolt",
    client: "Revolt, La Gajjar Group",
    year: 2026,
    industry: "Drinks",
    role: "Posters, films",
    services: ["Posters", "Films"],
    summary: "One bottle against the ocean, the desert and the sun.",
    challenge: "A drinks brand needs quick recognition and energy that repeats, not a set of unrelated posts.",
    approach:
      "We fixed the frame and changed the world around it. The bottle stands in the centre and the line sits at the base. Behind it, the weather turns: waves, snow, heat and splashes of lemon.",
    made: "A poster series for Nimboo Masala Soda that works as one set, and a brand film for the full drinks range.",
    scene: {
      background: "linear-gradient(115deg, #fff04d 0%, #ffbe0b 100%)",
      ink: "#0b7a3b",
      word: "REVOLT",
      pattern: "rings",
      items: place([
        ["revolt-tamarind", 18, 6, 68, -10, 0.8],
        ["revolt-pomegranate", 34, 4, 80, -5, 1.3, 20],
        ["revolt-lemon", 50, -2, 94, 0, 1.8, 50],
        ["revolt-guava", 66, 4, 80, 5, 1.3, 80],
        ["revolt-litchi", 82, 6, 68, 10, 0.8],
      ]),
    },
    galleryLayout: "portrait",
    gallery: folder("revolt", "Revolt poster"),
  },
  {
    slug: "pick-and-bite",
    name: "Pick & Bite",
    client: "Pick & Bite",
    year: 2026,
    industry: "Healthy snacks",
    role: "Brand story, identity, packaging",
    services: ["Logo design", "Packaging"],
    summary: "A choosy bear, an orange door and a pantry full of favourites.",
    challenge:
      "Pick & Bite is for people who choose with care and eat with pleasure. It needed a face and a story that could carry makhana, khakhra and whatever comes next.",
    approach:
      "We wrote the story first. A bear who is hard to impress keeps an almost empty cupboard, then fills it with things worth coming back to. When visitors keep asking what he would pick, he paints his door orange and opens the pantry. Every brand element comes from that story: the bear, the doorway frame, the shelf pattern and the line “Goodness worth a bite”.",
    made: "The character story, logo, colour and type system, mascot poses, five pack colour options, three ragi chips pack concepts and shelf signage.",
    scene: {
      background: "linear-gradient(115deg, #ff8a45 0%, #ff6a1c 100%)",
      ink: "#4b2038",
      pattern: "rings",
      items: place([
        ["pb-can-green", 12, 8, 66, -8, 0.8],
        ["pb-pouch-blue", 27, 2, 76, -5, 1.2, 12],
        ["pb-pouch-green", 73, 2, 76, 5, 1.2, 88],
        ["pb-can-violet", 88, 8, 66, 8, 0.8],
        ["pb-logo", 50, 20, 58, 0, 1.7, 50],
      ]),
    },
    galleryLayout: "wide",
    gallery: folder("pickbite", "Pick & Bite"),
  },
  {
    slug: "sky-choice",
    name: "Sky Choice International",
    client: "Sky Choice International",
    year: 2026,
    industry: "Study abroad and travel",
    role: "Logo design",
    services: ["Logo design"],
    summary: "Twelve ways to draw a new beginning, and the one that took off.",
    challenge:
      "Going abroad is a big decision. The mark had to say direction, trust and movement without falling back on another plain aeroplane.",
    approach:
      "We explored twelve ideas, each built on one clear thought. Two directions meet in the letter S. A sunrise sits inside a cabin window. Three steps rise from an offer letter. In Atlas Fold, a world map becomes a folded paper plane.",
    made: "Four rounds of logo concepts with type and colour, and a final logo built on the folded map.",
    scene: {
      background: "linear-gradient(115deg, #1746c4 0%, #0b2867 100%)",
      ink: "#5b8cff",
      word: "SKYCHOICE",
      pattern: "rings",
      items: place([
        ["sky-mark-s", 12, 50, 28, -8, 0.7],
        ["sky-mark-letter", 22, 8, 30, -5, 1.1, 24],
        ["sky-mark-world", 76, 9, 28, 5, 1.1],
        ["sky-mark-visa", 88, 50, 28, 8, 0.7, 78],
        ["sky-mark-fold", 50, 40, 34, 0, 1.8, 50],
      ]),
    },
    galleryLayout: "wide",
    gallery: folder("skychoice", "Sky Choice"),
  },
  {
    slug: "jupi-food",
    name: "Jupi Food",
    client: "Jupi Food",
    year: 2026,
    industry: "Food",
    role: "Brand story, logo concepts",
    services: ["Logo design"],
    summary: "Two founders, one shared smile, three ways to say it.",
    challenge:
      "Two brothers built a packaging machinery business together and then started a food brand. The identity had to hold that journey and still feel like everyday food.",
    approach:
      "We drew three expressions of one promise, “Swaad jo apna lage”. Together Smile joins two forms into one welcoming face. Classic Wordmark leads with a strong initial and a golden curve. Jupi & Juppu adds a mascot who loves a snack break.",
    made: "Three complete identity concepts, each with logo versions, colour, type, pattern, signage, stationery and campaign layouts.",
    scene: {
      background: "linear-gradient(115deg, #fff0cf 0%, #ffd98a 100%)",
      ink: "#ff9d1e",
      pattern: "rings",
      items: place([
        ["jupi-logo-1", 23, 66, 18, -3, 0.9, 50],
        ["jupi-logo-2", 79, 63, 21, 3, 0.9],
        ["jupi-juppu", 51, 2, 62, 0, 1.6, 50],
      ]),
    },
    galleryLayout: "wide",
    gallery: folder("jupi", "Jupi Food"),
  },
  {
    slug: "jhatpat-tadka",
    name: "Jhatpat Tadka",
    client: "Jhatpat Tadka",
    year: 2026,
    industry: "Cooking channel",
    role: "Logo, brand guidelines",
    services: ["Logo design"],
    summary: "A warm signature for quick Indian home cooking.",
    challenge: "A recipe channel lives at thumbnail size. The identity had to feel like a real kitchen and still read as a tiny avatar.",
    approach:
      "The initials J and T form the signature. A chef’s hat signals cooking, a spice spoon carries the tadka, and a sprig of leaves balances the copper. The colours come from the kitchen: ivory, espresso, spice copper, curry olive and paprika.",
    made: "A logo in three uses, a colour palette, a type system, a tone of voice, and templates for the YouTube banner and Instagram.",
    scene: {
      background: "linear-gradient(115deg, #fbf6f1 0%, #ecd9c8 100%)",
      ink: "#b65e32",
      word: "TADKA",
      pattern: "rays",
      items: place([["jhatpat-logo", 50, 10, 80, 0, 1.4, 50]]),
    },
    galleryLayout: "wide",
    gallery: folder("jhatpat", "Jhatpat Tadka"),
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
