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
    tale: [
      "Once there was a bear who was very hard to please.",
      "His cupboard stayed almost empty, because he only kept food worth a second bite.",
      "Visitors kept asking the same thing: what would you pick?",
      "So he painted his door orange, and opened the pantry to everyone.",
    ],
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
    slug: "dhaasu",
    name: "Dhaasu",
    client: "Dhaasu Snacks & Namkeen, La Gajjar Group",
    year: 2026,
    industry: "Snacks for young buyers",
    role: "Packaging, posters, films, vans, website",
    services: ["Packaging", "Posters", "Films", "Websites"],
    summary: "The free gift became the hero, and every poster became a game.",
    challenge:
      "Product-only promotion was hiding the strongest offer. What really catches attention is the free gift inside the pack.",
    approach:
      "We moved to gift-first communication with bright pop colour. Each flavour became a game: a claw machine for Lucky Draw, a treasure maze for Jalpari, a bowling lane for Cornpuff. Bolder portrait posters speak to older teens.",
    made: "Packs for the fryums range with Magic Gulak, Ketchup Katori, Mood Masti, Wheels and Sawari, labels for the namkeen range, twenty posters, films, delivery vans and the website.",
    tale: [
      "Give a child five rupees and watch them at the shop counter.",
      "They do not read. They point.",
      "So we made packs that point back: a clay gulak full of coins, a car on a wild road, a smiley in many moods.",
      "And when the snack is finished, the gift inside keeps playing.",
    ],
    scene: {
      background: "linear-gradient(115deg, #f7262d 0%, #c20f3a 100%)",
      ink: "#ffd400",
      pattern: "rays",
    },
    story: dhaasuStory,
    flow: [
      {
        title: "The fryums.",
        text: "Five packs, each with its own little story. Magic Gulak hides a treasure, Ketchup Katori comes with its dip, Mood Masti changes its smile, and Wheels and Sawari are made for anyone who loves cars.",
        images: pick("dhaasunew", "Dhaasu packaging", [1, 2, 5, 4, 3]),
        layout: "grid",
      },
      {
        title: "The flavours.",
        text: "Six more packs, six strong colours. Each flavour has its own character, and packs with a free gift say so on the front.",
        images: folder("dhaasupacks", "Dhaasu packaging"),
        layout: "grid",
      },
      {
        title: "The namkeen labels.",
        text: "Twelve labels for the traditional side of the range. The bowl, the name and the colour sit in the same place, so the family is easy to spot and every taste is easy to find.",
        images: folder("dhaasunamkeen", "Dhaasu packaging"),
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
      {
        title: "On the road.",
        text: "A delivery van passes thousands of people a day, so we turned it into a moving shop window. Fryums on one side, namkeen on the other.",
        images: folder("dhaasuvan", "Dhaasu"),
        layout: "wide",
      },
      {
        title: "Online.",
        text: "The website brings the same yellow, the same squirrel and the whole range to the phone.",
        images: folder("web-dhaasu", "Dhaasu website"),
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
    role: "Packaging, posters",
    services: ["Packaging", "Posters"],
    summary: "Three crunchy families, one loud yellow name.",
    challenge:
      "Krinks speaks to buyers in India, the Gulf and beyond. The range needed a clearer structure and a consistent look that feels ready for export.",
    approach:
      "We gave each product line its own world. Crix Wrix shouts its flavour from the shelf, Farali Crunch lets you see the chips through the pack and Sohar Chips goes quiet and fine. On posters, Farali Crunch gets flat colour and one sharp visual joke: a front page, a lock, a missing drop of palm oil. The namkeen range borrows from kites, chessboards and palace halls. The pack never changes, so every poster still reads as Krinks.",
    made: "Packs for Crix Wrix, a pack design for the Farali Crunch fasting range, design routes for Sohar Chips, and twenty posters.",
    tale: [
      "A crisp has one second to be heard.",
      "So we gave Krinks a voice for every mood.",
      "Crix Wrix is the loud friend. Farali Crunch keeps you company on a fasting day. Sohar is the calm one at the good table.",
      "Three characters. The same yellow name on all of them.",
    ],
    scene: {
      background: "linear-gradient(115deg, #ffd23a 0%, #ffb300 100%)",
      ink: "#5a2596",
      pattern: "rays",
    },
    acts: [
      { name: "Crix Wrix", line: "Crinkle-cut, loud and full of flavour", background: "linear-gradient(115deg, #ffd23a 0%, #ffa800 100%)", ink: "#4b1f86", pattern: "rays", items: [cut("krinks-onion"), cut("krinks-tomato"), cut("krinks-korean")] },
      { name: "Farali Crunch", line: "Made for fasting days. No palm oil.", background: "linear-gradient(115deg, #ff6b4a 0%, #d92f26 100%)", ink: "#fff4d6", pattern: "rings", items: [cut("krinks-farali-blue"), cut("krinks-farali-black"), cut("krinks-farali-red")] },
      { name: "Sohar Chips", line: "A finer, quieter chip", background: "linear-gradient(115deg, #3c2170 0%, #1c0f3d 100%)", ink: "#f3ebd3", pattern: "rings", items: [cut("sohar-sky"), cut("sohar-violet"), cut("sohar-cream")] },
    ],
    flow: [
      {
        title: "Crix Wrix.",
        text: "The star of the range. Every flavour fills the whole pack with one hot colour, and the crinkle-cut chips jump out of the bowl at you.",
        images: pick("krinkspacks", "Krinks packaging", [1, 2, 3]),
        layout: "grid",
      },
      {
        title: "Farali Crunch, the pack.",
        text: "Our design for the fasting range. A clear window shows the real chips, a simple band names the flavour and “No palm oil” sits where everyone looks first.",
        images: pick("krinkspacks", "Krinks packaging", [4, 5, 6]),
        layout: "grid",
      },
      {
        title: "Sohar Chips.",
        text: "Two design routes for a finer chip. One draws a quiet coast in thin lines, the other makes the flavour the headline.",
        images: pick("krinkspacks", "Krinks packaging", [7, 8, 9]),
        layout: "grid",
      },
      {
        title: "Farali Crunch, the posters.",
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
    slug: "gulaloo",
    name: "Gulaloo",
    client: "Gulal brand, naming project",
    year: 2026,
    industry: "Holi colours",
    role: "Naming, logo, characters",
    services: ["Logo design"],
    summary: "A name that laughs out loud.",
    challenge:
      "Gulal is sold in plain bags for a few weeks a year, and almost nobody remembers who made it. The brand needed a name people enjoy saying and a face they look for next Holi.",
    approach:
      "We kept the word everyone knows and let it play. Gulal is the product. The extra “oo” is the sound you make when the colour hits you. The letters are round and bouncy like a laugh, and three friends dance beside them. Marigold yellow leads, pink brings the expression.",
    made: "Three complete name and logo ideas: Gulaloo, Rangooba and Hueloka. Each one has drawings, characters, colours and everyday uses, from signs to clothing.",
    tale: [
      "It starts with one pinch of colour and one friend who is not looking.",
      "For a moment the whole street is quiet. Then somebody laughs: gulaloo!",
      "We heard that sound and wrote it down. That was the name.",
      "A little less shy. A lot more Holi.",
    ],
    scene: { background: "#fecd3f", ink: "#e01b6a", pattern: "rings" },
    flow: [
      {
        title: "From pencil to Gulaloo.",
        text: "The first drawings, the name with its laughing boy, and the three friends who carry the brand. The line is “Khul ke khilo.”",
        images: pick("gulaloo", "Gulaloo", [1, 2, 3]),
        layout: "wide",
      },
      {
        title: "Gulaloo out in the world.",
        text: "A sign, a T-shirt and a phone. The yellow works like a little sun on every wall.",
        images: pick("gulaloo", "Gulaloo", [4]),
        layout: "wide",
      },
      {
        title: "Second idea: Rangooba.",
        text: "“Rang mein milo.” Two friends so close that they share one hug. Warm, round and a little cheeky.",
        images: pick("gulaloo", "Gulal brand", [5, 6, 7]),
        layout: "wide",
      },
      {
        title: "Third idea: Hueloka.",
        text: "“A world in colour.” A ring of colour sits inside the word, and dancers move round it.",
        images: pick("gulaloo", "Gulal brand", [8, 9, 10]),
        layout: "wide",
      },
    ],
  },
  {
    slug: "revolt",
    name: "Revolt",
    client: "Revolt, La Gajjar Group",
    year: 2026,
    industry: "Drinks",
    role: "Label design, posters, films, vans",
    services: ["Packaging", "Posters", "Films"],
    summary: "A drink with a temper, and a label that looks you in the eye.",
    challenge: "A drinks brand needs quick recognition and energy that repeats, not a set of unrelated posts.",
    approach: "For Revolt Energy we drew the feeling, not the ingredient: a face made of fire and lightning on deep purple. For the fruit drinks we fixed the frame and changed the world around it. The bottle stands in the centre while the weather turns: waves, snow, heat and splashes of lemon.",
    made: "The Revolt Energy label, label artwork for Attitude and Red, van branding, two poster series and films for the range.",
    tale: [
      "It is 2 am. The road is long, the exam is close, the shift is not over.",
      "This is the hour Revolt Energy was made for.",
      "So the label does not whisper. It wakes up, with fire in its eyes.",
      "One look in a fridge full of bottles, and you know which one is on your side.",
    ],
    scene: {
      background: "linear-gradient(115deg, #fff04d 0%, #ffbe0b 100%)",
      ink: "#0b7a3b",
      pattern: "rings",
    },
    acts: [
      { name: "Energy", line: "Low battery? Back to 100%.", background: "radial-gradient(circle at 50% 60%, #8a35ff 0%, #3a0f8c 50%, #170542 100%)", ink: "#ffe600", pattern: "rays", items: [cut("revolt-energy")] },
      { name: "Fruit drinks", line: "Turn it up.", background: "linear-gradient(115deg, #ff5a6e 0%, #e0284a 100%)", ink: "#ffffff", pattern: "rings", items: [cut("revolt-tamarind"), cut("revolt-guava"), cut("revolt-lemon"), cut("revolt-pomegranate"), cut("revolt-litchi")] },
      { name: "Red", line: "Red. Set. Go.", background: "linear-gradient(115deg, #ffe600 0%, #ffc400 100%)", ink: "#b80d1b", pattern: "rays", items: [cut("revolt-red")] },
    ],
    flow: [
      {
        title: "Revolt Energy.",
        text: "The label and the bottles. Purple for the night, yellow for the spark, and a face nobody forgets.",
        images: pick("revoltenergy", "Revolt packaging", [1, 2, 6, 5]),
        layout: "grid",
      },
      {
        title: "Energy on wheels.",
        text: "The same power on the side of a van, big enough to read from across the road.",
        images: pick("revoltenergy", "Revolt", [3, 4]),
        layout: "wide",
      },
      {
        title: "New posters.",
        text: "Five ideas, one thought each. A battery that fills up, a city that sleeps, a race that starts on red.",
        images: folder("revoltnew", "Revolt poster"),
        layout: "grid",
      },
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
    summary: "It started with a pencil and a folded piece of paper.",
    challenge:
      "Going abroad is a big decision. The mark had to say direction, trust and movement without falling back on another plain aeroplane.",
    approach: "We began on paper. A plane was the obvious drawing, so we asked what it should carry. The answer was the world. The map moved onto the wing, the fold became the tail, and one shape now says travel, planning and lightness.",
    made: "The drawing, the concept and the final logo, with its colours, its lettering and a small brand guide.",
    tale: [
      "Every journey abroad starts with a sheet of paper. A form, a letter, a map.",
      "So we took a sheet of paper too, and a pencil.",
      "We folded it into a plane, and drew the whole world on its wing.",
      "Then we let it go.",
    ],
    scene: {
      background: "linear-gradient(115deg, #1746c4 0%, #0b2867 100%)",
      ink: "#5b8cff",
      pattern: "rings",
    },
    story: skyStory,
    flow: [
      {
        title: "The concept sheets.",
        text: "The pages we shared along the way, with the thought and the lettering behind every direction.",
        images: folder("skychoice", "Sky Choice"),
        layout: "wide",
      },
    ],
  },
  {
    slug: "frylo-gol-mol",
    name: "Frylo",
    client: "Frylo, La Gajjar Group",
    year: 2026,
    industry: "Ready-to-fry snacks",
    role: "Packaging, posters, films",
    services: ["Packaging", "Posters", "Films"],
    summary: "A family snack since 1979, ready for a new generation.",
    challenge:
      "Frylo has made snacks since 1979. That legacy needed to feel current and work for international audiences without losing its Indian food character.",
    approach:
      "The product is a perfect golden ball, so we made it the character. It walks on the moon, drives a race car and runs a DJ set. A quieter Hindi series keeps the everyday side: tea, family, and one more bite.",
    made: "The Tyfoonz pack in roll format, two poster worlds for Gol Mol, one playful and one homely, plus festive films and a brand film about the factory and its exports.",
    tale: [
      "Since 1979 a small papad has been dropped into hot oil, and puffed up with pride.",
      "Grandmothers know it. Their grandchildren scroll past it.",
      "So we let the papad have some fun: a trip to the moon, a race, a wave to surf.",
      "Same snack, same kitchen. A brand new reason to smile.",
    ],
    scene: {
      background: "radial-gradient(circle at 70% 130%, #1d5a94 0%, #0b1430 55%, #060a1c 100%)",
      ink: "#ff8a1f",
      pattern: "rings",
    },
    acts: [
      { name: "Tyfoonz", line: "Crispy, crunchy, ready to fry", background: "linear-gradient(115deg, #ee2b24 0%, #b40f1b 100%)", ink: "#ffe14d", pattern: "rays", items: [cut("frylo-tyfoonz-3d"), cut("frylo-tyfoonz-classic")] },
      { name: "Gol Mol", line: "The papad that went to space", background: "radial-gradient(circle at 70% 130%, #1d5a94 0%, #0b1430 55%, #060a1c 100%)", ink: "#ff9a3c", pattern: "rings", items: [cut("frylo-golmol")] },
    ],
    flow: [
      {
        title: "Tyfoonz, the roll format.",
        text: "A long clear roll becomes a pack. The real papad fills the window, and one band of yellow and red carries the name, the sound and the promise.",
        images: folder("tyfoonz", "Frylo packaging"),
        layout: "grid",
      },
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
    tale: [
      "Two brothers built machines that pack other people’s food.",
      "One day they looked at an empty pack in their hands and thought: why not ours?",
      "We put both of them into the logo. Two forms, one smile.",
      "That is how it tastes when it feels like your own.",
    ],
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
    slug: "propshort",
    name: "PropShort",
    client: "PropShort",
    year: 2026,
    industry: "Property news",
    role: "Mobile app, website",
    services: ["Websites"],
    summary: "Property news you can finish before the lift arrives.",
    challenge:
      "Property news is long, scattered and mostly about somebody else’s city. A buyer, a broker and an investor all need the same thing: what changed near me, and what does it mean.",
    approach:
      "One story fills one screen and stays under 60 words. You swipe up for the next one, pick your own cities, and the original source is always one tap away. The website explains this without a lecture: a building goes up floor by floor while you scroll, and the app feed moves next to it.",
    made: "The app for iPhone and Android, and the website that introduces it. The app covers more than 70 Indian cities and can be read in several languages.",
    tale: [
      "A new metro line is announced. Somewhere, a flat just became worth more.",
      "Its owner finds out three weeks later, from a cousin.",
      "So we put the whole market under one thumb. Your city, sixty words, swipe.",
      "Now the cousin asks the owner.",
    ],
    scene: { background: "linear-gradient(115deg, #ff7a2b 0%, #d93a06 100%)", ink: "#ffffff", pattern: "rays" },
    flow: [
      {
        title: "The app.",
        text: "A picture, a headline and a few clear lines. The buttons stay under the thumb, and the orange only appears where you can do something.",
        images: folder("propshort", "PropShort app"),
        layout: "grid",
      },
      {
        title: "The website.",
        text: "It opens at night over the city. Then a tower grows behind the text, from the first floor to a finished skyline, as you scroll to the download buttons.",
        images: folder("web-propshort", "PropShort website"),
        layout: "wide",
      },
    ],
  },
  {
    slug: "jmj-logistics",
    name: "JMJ Logistics",
    client: "JMJ Logistics Services, London",
    year: 2026,
    industry: "Courier and logistics",
    role: "Website",
    services: ["Websites"],
    summary: "Same-day London, made simple.",
    challenge:
      "People who need a courier are in a hurry. They want to know three things: do you cover my area, can you take my load, and how do I book.",
    approach:
      "The first screen answers all three. A short headline, a quote button and the services as clear cards. Navy and a strong blue keep it serious, and the page stays light and easy to read on a phone.",
    made: "A complete website with services, coverage, an about section and quote requests. An international project for a client in the United Kingdom.",
    tale: [
      "Somewhere in London a parcel has to cross the city before five.",
      "The person sending it has a phone, a coffee and no time.",
      "We gave them one clear page: what, where, how to book.",
      "By the time the coffee is finished, the van can be on its way.",
    ],
    scene: { background: "linear-gradient(115deg, #1f6bff 0%, #0a1c4a 100%)", ink: "#ffffff", pattern: "rings" },
    flow: [
      {
        title: "The website.",
        text: "The home page on a desktop: the promise first, then the facts and the services.",
        images: folder("web-jmj", "JMJ Logistics website"),
        layout: "wide",
      },
    ],
  },
  {
    slug: "modtech",
    name: "Modtech",
    client: "Modtech",
    year: 2026,
    industry: "Foundry machines and robotics",
    role: "Website, social media",
    services: ["Websites"],
    summary: "Heavy machines, explained lightly.",
    challenge:
      "Modtech builds machines for investment casting and robots for foundries. The work is impressive, but hard to explain to a buyer who has two minutes.",
    approach:
      "We put the two words that matter on the first screen: casting and automation. Each machine then gets its own short page, and dark green gives the site the calm of a control room. Social media tells the same story between the visits.",
    made: "The website, from structure to finished pages, and ongoing social media management.",
    tale: [
      "Deep inside a factory a robot arm lifts something glowing.",
      "It is beautiful, and hardly anyone has seen it.",
      "We opened the doors: one website, a few clear words and a steady rhythm of posts.",
      "Now the machine can introduce itself.",
    ],
    scene: { background: "linear-gradient(115deg, #18c07a 0%, #06281c 100%)", ink: "#ffffff", pattern: "rings" },
    flow: [
      {
        title: "The website.",
        text: "The first screen and the product pages. Short lines, clear lists and a lot of room.",
        images: folder("web-modtech", "Modtech website"),
        layout: "wide",
      },
    ],
  },
  {
    slug: "tattvamudra",
    name: "Tattvamudra",
    client: "Tattvamudra",
    year: 2026,
    industry: "Vastu consultancy",
    role: "Website",
    services: ["Websites"],
    summary: "A website that feels like a quiet room.",
    challenge:
      "Vastu is personal. Before people ask someone into their home, they want to feel trust.",
    approach:
      "We made space. Warm ivory, thin circles like an old floor plan and a serif that speaks softly. The symbol sits still beside the words, and the booking button is always within reach.",
    made: "A complete website with services, an introduction to the practice and consultation booking.",
    tale: [
      "Walk into a room where everything is in the right place.",
      "Nobody has to tell you. You simply breathe a little slower.",
      "We tried to build that room on a screen.",
      "Where space meets stillness.",
    ],
    scene: { background: "linear-gradient(115deg, #f2b65a 0%, #8c2f1c 100%)", ink: "#ffffff", pattern: "rings" },
    flow: [
      {
        title: "The website.",
        text: "The welcome, the practice and the services. One thought at a time.",
        images: folder("web-tattva", "Tattvamudra website"),
        layout: "wide",
      },
    ],
  },
  {
    slug: "la-gajjar",
    name: "La Gajjar Mithai",
    client: "La Gajjar",
    year: 2026,
    industry: "Festive sweets",
    role: "Gift box design",
    services: ["Packaging"],
    summary: "A Diwali box that tells the whole evening.",
    challenge:
      "A sweet box is usually opened once and thrown away. This one had to be good enough to stay on the table.",
    approach:
      "We divided the lid like a rangoli. Every square shows one moment of Diwali evening: the lamp, the laddoos, the lantern, the first sparkler. In the middle a couple lights the diya together. “Sweeten Your Diwali” runs along the side.",
    made: "The complete Diwali gift box, lid and sides.",
    tale: [
      "At six in the evening the house smells of ghee and marigold.",
      "Someone draws the rangoli, someone hides a laddoo, someone looks for the matches.",
      "We put the whole evening on one lid.",
      "So the box feels like Diwali before you even open it.",
    ],
    scene: { background: "linear-gradient(115deg, #ffc0cb 0%, #ff8fae 100%)", ink: "#4a1a6b", pattern: "rays" },
    acts: [
      { name: "Happy Diwali", line: "The whole evening on one lid", background: "linear-gradient(115deg, #ffd3dc 0%, #ff9db5 100%)", ink: "#4a1a6b", pattern: "rays", items: [cut("lagajjar-box")] },
    ],
    flow: [
      {
        title: "The box.",
        text: "Purple, orange and pink tiles, bright enough to stand out in a pile of gifts. The name stays clear on the lid and on the front.",
        images: folder("lagajjar", "La Gajjar packaging"),
        layout: "wide",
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
    tale: [
      "Every Indian home has a tin of namkeen and a song everyone knows.",
      "We put the two together.",
      "Each pack got a role, one prop and one line from a film song.",
      "Twenty posters later, the snack shelf looks like a film set.",
    ],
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
    slug: "nafed",
    name: "Nafed Namkeen",
    client: "Nafed",
    year: 2026,
    industry: "Namkeen",
    role: "Packaging proposal",
    services: ["Packaging"],
    summary: "A trusted name, dressed for today’s shelf.",
    challenge:
      "Nafed is a name India has known for decades. Its namkeen had to carry that trust and still stand out beside bright private brands.",
    approach:
      "We kept the green sign at the top and gave every product its own deep colour. The bowl fills the lower half, the name is set in strong letters in English and Hindi, and four small signs explain the quality.",
    made: "A packaging proposal for four products: Sing Bhujia, Sev Mumura, Aloo Sev and Ratlami Sev.",
    tale: [
      "Some names do not need an introduction. Your grandfather trusted them.",
      "But trust can look tired on a shelf full of shouting packs.",
      "So we changed the clothes and left the heart alone.",
      "One green sign, four strong colours, the taste of tradition.",
    ],
    scene: { background: "linear-gradient(115deg, #ffe8b0 0%, #ffc94d 100%)", ink: "#0f6b34", pattern: "rings" },
    acts: [
      { name: "Nafed", line: "The taste of tradition, in four colours", background: "linear-gradient(115deg, #ffe8b0 0%, #ffc94d 100%)", ink: "#0f6b34", pattern: "rings", items: [cut("nafed-range")] },
    ],
    flow: [
      {
        title: "The range.",
        text: "Four packs side by side. One layout, so the shelf reads as a single brand from far away.",
        images: folder("nafed", "Nafed packaging"),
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
    tale: [
      "Ten minutes. One pan. Everybody is hungry.",
      "That is when a tadka does its magic: a little oil, a little spice, one big sound.",
      "We gave that moment a signature, with a chef’s hat and a spoon.",
      "Small enough for a thumbnail. Warm enough for a kitchen.",
    ],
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
