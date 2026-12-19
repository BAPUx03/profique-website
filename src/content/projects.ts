import { cut, folder, type CutName } from "./art";
import { dhaasuStory } from "./dhaasu";
import { jupiStory } from "./jupi-food";
import { khakhraLabel, pickAndBiteStory } from "./pick-and-bite";
import { skyStory } from "./sky-choice";
import type { Project, SceneItem, SizedImage } from "./types";

/*
 * Stories come from the studio's own portfolio, brand story and guideline PDFs.
 * No sales or growth figures are claimed. Add them only when the client confirms them.
 */

/** name, x, bottom, size, rotate, depth, x on phones */
type Placement = [CutName, number, number, number, number, number, number?];

const place = (items: Placement[]): SceneItem[] =>
  items.map(([name, x, bottom, size, rotate, depth, mobileX]) => ({ ...cut(name), x, bottom, size, rotate, depth, mobileX }));

const pick = (name: Parameters<typeof folder>[0], label: string, numbers: number[]): SizedImage[] => {
  const images = folder(name, label);
  return numbers.map((number) => images[number - 1]);
};

const entries: Omit<Project, "gallery">[] = [
  {
    slug: "pick-and-bite",
    name: "Pick & Bite",
    client: "Pick & Bite",
    year: 2026,
    industry: "Healthy snacks",
    role: "Brand story, mascot, identity, packaging",
    services: ["Logo design", "Packaging"],
    summary: "A choosy bear, an orange door and a pantry full of favourites.",
    challenge:
      "Pick & Bite is for people who choose with care and eat with pleasure. It needed a face and a story that could carry makhana, khakhra and whatever comes next.",
    approach:
      "We wrote the story first. A bear who is hard to impress keeps an almost empty cupboard, then fills it with things worth coming back to. When visitors keep asking what he would pick, he paints his door orange and opens the pantry. Every brand element comes from that story: the bear, the doorway frame, the shelf pattern and the line “Goodness worth a bite”.",
    made: "The character story and tagline, the bear and his poses, the logo, colours and type, the “Khakhra on Repeat” label for mini khakhra, pack options for makhana and ragi chips, and shelf signage.",
    scene: {
      background: "linear-gradient(115deg, #ff8a45 0%, #ff6a1c 100%)",
      ink: "#4b2038",
      pattern: "rings",
    },
    story: pickAndBiteStory,
    flow: [
      {
        title: "The khakhra label.",
        text: "One wrap for the mini khakhra tub. The front shows the bear, the name and the snack. The back keeps one line: Big beats. Good eats.",
        images: [khakhraLabel],
        layout: "wide",
      },
      {
        title: "The story and the mascot.",
        text: "Three story pages, the bear in his three moods and a pattern taken from the pantry shelf. Everything on a pack starts here.",
        images: pick("pickbite", "Pick & Bite", [2, 3, 4, 5, 6]),
        layout: "wide",
      },
      {
        title: "The options we explored.",
        text: "Colour and layout routes for khakhra, makhana and ragi chips. Trying them side by side showed how far the family can stretch.",
        images: pick("pickbite", "Pick & Bite", [1, 7, 8, 9, 10, 11, 12, 13]),
        layout: "wide",
      },
      {
        title: "In the shop.",
        text: "A standee and shelf signs carry the same bear and the same door to the place where people choose.",
        images: pick("pickbite", "Pick & Bite", [14]),
        layout: "wide",
      },
    ],
  },
  {
    slug: "krinks",
    name: "Krinks Originals",
    client: "Krinks Originals",
    year: 2026,
    industry: "Snacks, international",
    role: "Poster campaign",
    services: ["Posters"],
    summary: "A snack range with a poster for every mood, and a pack that always stays the hero.",
    challenge:
      "Krinks speaks to buyers in India, the Gulf and beyond. The range needed a clearer structure and a consistent look that feels ready for export.",
    approach:
      "We gave each product line its own world. Farali Crunch gets flat colour and one sharp visual joke: a front page, a lock, a missing drop of palm oil. The namkeen range borrows from kites, chessboards and palace halls. The pack never changes, so every poster still reads as Krinks.",
    made: "Twenty posters: one set for Farali Crunch and one for the namkeen range.",
    scene: {
      background: "linear-gradient(115deg, #ffd23a 0%, #ffb300 100%)",
      ink: "#5a2596",
      pattern: "rays",
    },
    posters: pick("krinks", "Krinks poster", [12, 4, 14, 3, 10]),
    flow: [
      {
        title: "Farali Crunch.",
        text: "Eight posters for the fasting range. Flat colour, one pack and one sharp visual joke: a front page, a lock and key, a missing drop of palm oil.",
        images: pick("krinks", "Krinks poster", [1, 2, 5, 6, 7, 8, 9, 13]),
        layout: "grid",
      },
      {
        title: "The namkeen range.",
        text: "Twelve posters with richer worlds. Kites, chessboards and palace halls give every flavour its own stage, while the pack stays in the centre.",
        images: pick("krinks", "Krinks poster", [3, 4, 10, 11, 12, 14, 15, 16, 17, 18, 19, 20]),
        layout: "grid",
      },
    ],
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
    },
    posters: pick("samrat", "Samrat poster", [10, 4, 3, 13, 9]),
    flow: [
      {
        title: "Straight from the songs.",
        text: "Ten posters that borrow a line people already hum. The song sets the mood and one prop does the acting.",
        images: pick("samrat", "Samrat poster", [3, 4, 5, 6, 7, 8, 9, 10, 11, 12]),
        layout: "grid",
      },
      {
        title: "Everyday moods.",
        text: "Ten posters about small daily moments: a slow afternoon, a boring day, a 4 pm craving. The group posters bring the full cast together.",
        images: pick("samrat", "Samrat poster", [1, 2, 13, 14, 15, 16, 17, 18, 19, 20]),
        layout: "grid",
      },
    ],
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
      pattern: "rings",
    },
    posters: pick("golmol", "Gol Mol poster", [10, 2, 1, 17, 9]),
    flow: [
      {
        title: "Gol Mol in space.",
        text: "The round papad puts on a space suit. Six posters follow one mission, from lift-off to the moon.",
        images: pick("golmol", "Gol Mol poster", [1, 3, 4, 5, 6, 7]),
        layout: "grid",
      },
      {
        title: "Gol Mol at play.",
        text: "Surfing, racing, football and a DJ set. The shape of the snack decides the joke every time.",
        images: pick("golmol", "Gol Mol poster", [2, 14, 15, 16, 17, 18]),
        layout: "grid",
      },
      {
        title: "Gol Mol at home.",
        text: "The quiet series, mostly in Hindi. A clock where it is always tea time, an empty bowl, one more bite.",
        images: pick("golmol", "Gol Mol poster", [8, 9, 10, 11, 12, 13]),
        layout: "grid",
      },
    ],
  },
  {
    slug: "dhaasu",
    name: "Dhaasu",
    client: "Dhaasu Snacks & Namkeen, La Gajjar Group",
    year: 2026,
    industry: "Snacks for young buyers",
    role: "Packaging, posters, films",
    services: ["Packaging", "Posters", "Films"],
    summary: "The free gift became the hero, and every poster became a game.",
    challenge:
      "Product-only promotion was hiding the strongest offer. What really catches attention is the free gift inside the pack.",
    approach:
      "We moved to gift-first communication with bright pop colour. Each flavour became a game: a claw machine for Lucky Draw, a treasure maze for Jalpari, a bowling lane for Cornpuff. Bolder portrait posters speak to older teens.",
    made: "Packs for flavours from Cornpuff and Jalpari FunRolls to Snack Sticks and Pasta Ka Time, a poster system across the range, and films for launch and festivals.",
    scene: {
      background: "linear-gradient(115deg, #f7262d 0%, #c20f3a 100%)",
      ink: "#ffd400",
      pattern: "rays",
    },
    story: dhaasuStory,
    flow: [
      {
        title: "The packaging.",
        text: "Six packs, six strong colours. Each flavour has its own character, and packs with a free gift say so on the front.",
        images: folder("dhaasupacks", "Dhaasu packaging"),
        layout: "grid",
      },
      {
        title: "The games.",
        text: "Sixteen posters where the pack becomes a game you want to play: a claw machine, a treasure maze, a bowling lane.",
        images: pick("dhaasu", "Dhaasu poster", [1, 2, 4, 5, 6, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 20]),
        layout: "grid",
      },
      {
        title: "The attitude.",
        text: "Four tall posters for older teens. Real people, bold fashion and short lines in Hinglish.",
        images: pick("dhaasu", "Dhaasu poster", [3, 7, 8, 19]),
        layout: "grid",
      },
    ],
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
      pattern: "rings",
    },
    posters: pick("revolt", "Revolt poster", [4, 2, 1, 3, 9]),
    flow: [
      {
        title: "New weather.",
        text: "Eight posters with one fixed frame. The bottle never moves. Waves, snow, heat and open sky change around it.",
        images: pick("revolt", "Revolt poster", [1, 2, 3, 4, 6, 7, 11, 12]),
        layout: "grid",
      },
      {
        title: "Lemon, masala and summer.",
        text: "Five posters that stay closer to the taste: lemon slices, ice, and slow summer evenings.",
        images: pick("revolt", "Revolt poster", [5, 8, 9, 10, 13]),
        layout: "grid",
      },
    ],
  },
  {
    slug: "sky-choice",
    name: "Sky Choice International",
    client: "Sky Choice International",
    year: 2026,
    industry: "Study abroad and travel",
    role: "Logo design, brand guide",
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
      pattern: "rings",
    },
    story: skyStory,
    flow: [
      {
        title: "The concept sheets.",
        text: "The four pages we presented, one for each round, with the thought and the lettering behind every direction.",
        images: folder("skychoice", "Sky Choice"),
        layout: "wide",
      },
    ],
  },
  {
    slug: "jupi-food",
    name: "Jupi Food",
    client: "Jupi Food",
    year: 2026,
    industry: "Food",
    role: "Brand story, logo, brand design",
    services: ["Logo design"],
    summary: "Two founders, one shared smile, three ways to say it.",
    challenge:
      "Two brothers built a packaging machinery business together. Then they wanted to enter FMCG with a food brand of their own. The identity had to hold that journey and still feel like everyday food.",
    approach:
      "We drew three expressions of one promise, “Swaad jo apna lage”. Together Smile joins two forms into one welcoming face. Classic Wordmark leads with a strong initial and a golden curve. Jupi & Juppu adds a mascot who loves a snack break.",
    made: "The brand story and three complete identity concepts, each with logo versions, colour, type, pattern, signage, stationery and campaign layouts. Marketing and sales support come next.",
    scene: {
      background: "linear-gradient(115deg, #fff0cf 0%, #ffd98a 100%)",
      ink: "#ff9d1e",
      pattern: "rings",
    },
    story: jupiStory,
    flow: [
      {
        title: "Concept one: Together Smile.",
        text: "The lead direction. The logo, how it is built, the smile pattern and the outdoor campaign.",
        images: pick("jupi", "Jupi Food", [1, 2, 3, 4]),
        layout: "wide",
      },
      {
        title: "Concept two: Classic Wordmark.",
        text: "The name leads in warm red, with a golden curve underneath. Shown here as a logo and on a shop front.",
        images: pick("jupi", "Jupi Food", [5, 6]),
        layout: "wide",
      },
      {
        title: "Concept three: Jupi & Juppu.",
        text: "A bright blue name and a snack-shaped friend. Juppu brings the brand to life on the website and the phone.",
        images: pick("jupi", "Jupi Food", [7, 8]),
        layout: "wide",
      },
    ],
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
      pattern: "rays",
      items: place([["jhatpat-logo", 50, 10, 80, 0, 1.4, 50]]),
    },
    flow: [
      {
        title: "The brand guide.",
        text: "The logo with the meaning of each part, the kitchen colour palette, and ready layouts for YouTube and Instagram.",
        images: folder("jhatpat", "Jhatpat Tadka"),
        layout: "wide",
      },
    ],
  },
];

export const projects: Project[] = entries.map((entry) => ({ ...entry, gallery: entry.flow.flatMap((part) => part.images) }));

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
