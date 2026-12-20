/* What each project page says about the brand: who they are, how they look and sound, and the ideas inside the work. */

export interface BrandNotes {
  about: string;
  /** Three words for the character of the brand. */
  character: [string, string, string];
  /** How the colours are used, in one line. */
  colourNote: string;
  colours: { name: string; hex: string }[];
  ideasTitle: string;
  ideas: { kind: "Poster" | "Pack" | "Logo" | "Mascot" | "Story" | "Film" | "Website" | "App" | "Name"; title: string; text: string }[];
}

export const brandNotes: Record<string, BrandNotes> = {
  krinks: {
    about:
      "Krinks Originals makes snacks for Indian and international shelves: Crix Wrix chips, Farali Crunch for fasting days, and a full range of classic namkeen.",
    character: ["Bold", "Playful", "Rooted"],
    colourNote: "Sunny yellow and purple carry the name. Each flavour then gets a colour of its own.",
    colours: [
      { name: "Krinks yellow", hex: "#FFE11A" },
      { name: "Deep purple", hex: "#4B2A86" },
      { name: "Chilli red", hex: "#D8232A" },
      { name: "Onion green", hex: "#1E9A4A" },
      { name: "Fasting cream", hex: "#F3EBD3" },
    ],
    ideasTitle: "One snack, one thought.",
    ideas: [
      { kind: "Pack", title: "Crix Wrix", text: "One flavour, one colour, edge to edge. The crinkle of the chip is the hero, so it gets the biggest space." },
      { kind: "Pack", title: "Farali Crunch", text: "On a fasting day people read the pack twice. So the front answers first: the real chips and no palm oil." },
      { kind: "Poster", title: "The Crunch Daily", text: "A launch told as front-page news. The three flavours sit where the lead photo would be." },
      { kind: "Poster", title: "Missing: palm oil", text: "The ingredient that is not there becomes the headline. One drop-shaped gap says it faster than a list." },
      { kind: "Poster", title: "Pepper plays royal", text: "Mari Gathiya takes its place on a chessboard, because pepper makes the strong move." },
      { kind: "Poster", title: "Turn up the crunch", text: "Five flavours stand on glowing columns, like the bars of a sound system at full volume." },
    ],
  },
  "samrat-namkeen": {
    about:
      "Samrat makes the namkeen people grow up with: Bikaneri Sev, Ratlami Sev, Papdi, Dalsev, Khatta Mitha Mix and masala chips.",
    character: ["Filmy", "Warm", "Proud"],
    colourNote: "Dark green and the red and yellow badge stay on every pack. The poster takes its colour from the mood of the song.",
    colours: [
      { name: "Samrat green", hex: "#0F4A2A" },
      { name: "Badge red", hex: "#C8202B" },
      { name: "Badge yellow", hex: "#F6DF2E" },
      { name: "Stage orange", hex: "#F0641E" },
      { name: "Night violet", hex: "#3B1470" },
    ],
    ideasTitle: "Every pack gets a role.",
    ideas: [
      { kind: "Poster", title: "Khaike paan Banaras wala", text: "Bikaneri Sev stands on a giant moustache made of sev. The swagger is in the prop, not the copy." },
      { kind: "Poster", title: "Kala chashma", text: "Oversized sunglasses lean behind Soya Chips. Nothing else is needed." },
      { kind: "Poster", title: "Badtameez dil", text: "A strand of sev becomes a sound wave, so you can almost hear how hot Ratlami is." },
      { kind: "Poster", title: "Snack forecast", text: "A small cloud rains soya sticks. The weather report promises a good mood." },
    ],
  },
  "frylo-gol-mol": {
    about:
      "Frylo is part of the La Gajjar Group and has made ready-to-fry snacks since 1979. Gol Mol is its oval papad: drop it in hot oil and it puffs into a golden ball.",
    character: ["Cheerful", "Curious", "Homely"],
    colourNote: "Orange and green come from the Gol Mol name. Deep navy turns the same snack into a space traveller.",
    colours: [
      { name: "Gol orange", hex: "#F58220" },
      { name: "Mol green", hex: "#4E9F2F" },
      { name: "Frylo red", hex: "#E1141E" },
      { name: "Papad gold", hex: "#E3B95B" },
      { name: "Space navy", hex: "#0B1430" },
    ],
    ideasTitle: "The papad is the star.",
    ideas: [
      { kind: "Poster", title: "Crunch has lift-off", text: "The pack rides inside a rocket and the papad wears the space suit. A kitchen snack gets a mission." },
      { kind: "Poster", title: "Surf the crunch", text: "One wave, one orange sun, one very round surfer. The shape of the product does the storytelling." },
      { kind: "Poster", title: "Chai ho, to Gol Mol ho", text: "A clock where it is always tea time. The quiet series lives in real homes and speaks Hindi." },
      { kind: "Film", title: "Navratri loading", text: "A festive countdown that fills like a progress bar and ends on the pack." },
    ],
  },
  dhaasu: {
    about:
      "Dhaasu is a snack brand from the La Gajjar Group, made for quick choices at the neighbourhood shop. Many packs hide a small free gift.",
    character: ["Loud", "Lucky", "Full of games"],
    colourNote: "Every flavour owns one strong colour, so a child can ask for a pack without reading its name.",
    colours: [
      { name: "Dhaasu red", hex: "#E3232B" },
      { name: "Gift yellow", hex: "#FFD400" },
      { name: "Jalpari pink", hex: "#E0197D" },
      { name: "Whistle blue", hex: "#19B5DC" },
      { name: "Balloon purple", hex: "#4A1D7A" },
    ],
    ideasTitle: "Snack first. Then play.",
    ideas: [
      { kind: "Pack", title: "Magic Gulak", text: "Every Indian child has shaken a clay money pot to hear what is inside. The pack borrows that curiosity." },
      { kind: "Pack", title: "Mood Masti", text: "One big smiley, many moods and an emoji gift inside. Turn it, and the mood changes." },
      { kind: "Poster", title: "Catch the luck", text: "Lucky Draw sits inside a claw machine. Everyone knows the feeling of almost winning." },
      { kind: "Poster", title: "Dive for the treasure", text: "Jalpari becomes an underwater maze with jewels along the way, because the gift inside is jewellery." },
      { kind: "Pack", title: "Jalpari FunRolls", text: "A mermaid on hot pink, because the surprise inside is jewellery. The picture tells you before the words do." },
      { kind: "Pack", title: "Snack Sticks", text: "A whistle, a policeman and the line “Seeti bajake”. The free whistle becomes the whole idea of the pack." },
    ],
  },
  revolt: {
    about: "Revolt is the drinks brand of the La Gajjar Group, with fruit juices, masala sodas and energy drinks.",
    character: ["Electric", "Fresh", "Fearless"],
    colourNote: "The fruit decides the colour of the bottle. White, navy and lemon yellow hold the range together.",
    colours: [
      { name: "Lemon yellow", hex: "#FFE600" },
      { name: "Nimboo green", hex: "#0E8A3A" },
      { name: "Revolt navy", hex: "#14233F" },
      { name: "Guava pink", hex: "#E84B6A" },
      { name: "Tamarind brown", hex: "#A6421A" },
    ],
    ideasTitle: "One thought in every bottle.",
    ideas: [
      { kind: "Pack", title: "The face on Revolt Energy", text: "Fire and lightning form a face that stares back from the fridge. No fruit, only attitude." },
      { kind: "Poster", title: "Low battery?", text: "The bottle stands inside a battery and fills it. Everybody with a phone understands it in a second." },
      { kind: "Film", title: "Back to 100%", text: "Ten seconds from a blinking red battery to a full line-up on the beat." },
      { kind: "Poster", title: "Even the ocean agrees", text: "A wave curls round the bottle and keeps its distance. The drink looks like the calm centre of a storm." },
      { kind: "Poster", title: "Heat meets its match", text: "The sun sits right behind the cap like a halo. It is the hottest poster in the set, for the coldest drink." },
      { kind: "Poster", title: "Refresh the extreme", text: "Desert on one side, sea on the other. The bottle is the line where they meet." },
      { kind: "Film", title: "Unleash the power", text: "Lightning, splashes and fast cuts introduce the range, then every bottle lines up for the last frame." },
    ],
  },
  "pick-and-bite": {
    about: "Pick & Bite makes snacks such as makhana, mini khakhra and ragi chips for people who choose with care and eat with pleasure.",
    character: ["Warm", "Playful", "Clear"],
    colourNote: "Tangerine leads, plum carries the words and cream gives the bear a home.",
    colours: [
      { name: "Tangerine", hex: "#FF7A32" },
      { name: "Deep plum", hex: "#4B2038" },
      { name: "Warm cream", hex: "#FFF1D6" },
      { name: "Caramel", hex: "#B86B3C" },
      { name: "Amber", hex: "#FFBC22" },
    ],
    ideasTitle: "A story you can hold.",
    ideas: [
      { kind: "Logo", title: "The bear and the name", text: "The face and the stacked letters work as one sign. On small spaces the bear can stand alone." },
      { kind: "Mascot", title: "Choose, taste, enjoy", text: "One bear, three clear actions. The amber glasses stay the same in every scene, so he is always himself." },
      { kind: "Story", title: "The orange door", text: "The doorway from the story frames the logo, the mascot and the product, and becomes the brand pattern too." },
      { kind: "Pack", title: "Khakhra on Repeat", text: "The round khakhra becomes a record and the bear becomes the DJ. One look and you know the snack and the mood." },
      { kind: "Pack", title: "Ragi chips", text: "Three routes for one new snack. One shouts the name, one makes the benefits easy to find and one joins the makhana family." },
    ],
  },
  "sky-choice": {
    about: "Sky Choice International is a visa consultancy that guides people who want to study, work or travel abroad. It also plans trips, books hotels and puts together holiday packages.",
    character: ["Trusted", "Forward", "Open"],
    colourNote: "Two blues, one for the sky and one for the uniform of people you can trust.",
    colours: [
      { name: "Sky blue", hex: "#1746C4" },
      { name: "Navy", hex: "#0B2867" },
      { name: "White", hex: "#FFFFFF" },
    ],
    ideasTitle: "One thought in every mark.",
    ideas: [
      { kind: "Logo", title: "Atlas Fold", text: "A world map folded into a paper plane. It says travel, planning and lightness in one shape, and it became the final direction." },
      { kind: "Logo", title: "Choice Junction", text: "Two directions meet in the letter S, like a signpost for the decision ahead." },
      { kind: "Logo", title: "Window Seat", text: "A sunrise sits inside a cabin window. The same view opens in the letter o." },
      { kind: "Logo", title: "Offer Letter", text: "Three steps rise from an open envelope, so an offer letter becomes a way forward." },
    ],
  },
  "jupi-food": {
    about:
      "Jupi Food was started by two brothers who first built a packaging machinery business together. Their promise is simple: “Swaad jo apna lage”, taste that feels like your own.",
    character: ["Friendly", "Honest", "Together"],
    colourNote: "The lead concept pairs deep mulberry with ripe mango, rich enough for a festival and soft enough for every day.",
    colours: [
      { name: "Mulberry", hex: "#551C46" },
      { name: "Mango", hex: "#FFB52E" },
      { name: "White", hex: "#FFFFFF" },
    ],
    ideasTitle: "Three ways to be family.",
    ideas: [
      { kind: "Logo", title: "Together Smile", text: "Two forms, one for each founder, join in a single smile. The partnership is the logo." },
      { kind: "Logo", title: "Classic Wordmark", text: "A strong initial and a golden curve underneath. It feels familiar from the first day." },
      { kind: "Mascot", title: "Jupi & Juppu", text: "A snack-shaped friend who waves at you. He brings the brand into campaigns, shops and phones." },
    ],
  },
  "jhatpat-tadka": {
    about: "Jhatpat Tadka is a home cooking channel for quick recipes with real desi flavour.",
    character: ["Warm", "Quick", "Practical"],
    colourNote: "Every colour can be found in an Indian kitchen.",
    colours: [
      { name: "Warm ivory", hex: "#F8F3EF" },
      { name: "Espresso", hex: "#302722" },
      { name: "Spice copper", hex: "#B65E32" },
      { name: "Curry olive", hex: "#687A38" },
      { name: "Paprika", hex: "#A83920" },
    ],
    ideasTitle: "What is in the logo.",
    ideas: [
      { kind: "Logo", title: "JT monogram", text: "The two initials share one stem and form a signature that still reads at avatar size." },
      { kind: "Logo", title: "Chef’s hat", text: "It sits on the J and says cooking at first glance." },
      { kind: "Logo", title: "Spice spoon", text: "The bar of the T turns into a spoon with a pinch of masala, the tadka in the name." },
      { kind: "Logo", title: "Green leaves", text: "A small fresh note that balances the copper and keeps the mark light." },
    ],
  },
  gulaloo: {
    about: "A new brand for Holi colours. The brief was open: find the name, the look and the characters for a gulal that people ask for by name.",
    character: ["Joyful", "Loud", "Friendly"],
    colourNote: "Marigold yellow leads, pink brings the expression and a deep blue keeps the other two in place.",
    colours: [
      { name: "Marigold", hex: "#FECD3F" },
      { name: "Gulal pink", hex: "#E01B6A" },
      { name: "Festival blue", hex: "#1B3FB5" },
      { name: "White", hex: "#FFFFFF" },
    ],
    ideasTitle: "What is in the name.",
    ideas: [
      { kind: "Name", title: "Gulal plus a laugh", text: "The product is already in the word, so nobody has to ask what it is. The “oo” turns it into a sound." },
      { kind: "Logo", title: "Letters that bounce", text: "Thick, round and slightly out of line, like people laughing in a row." },
      { kind: "Mascot", title: "The three friends", text: "Yellow, pink and blue, always in the middle of a dance. They carry the party onto every bag and sign." },
      { kind: "Story", title: "Khul ke khilo", text: "Three short words that fit a wall, a pack and a T-shirt." },
    ],
  },
  propshort: {
    about: "PropShort is a property news app for India. It turns long reports into short stories and shows only the cities you follow.",
    character: ["Fast", "Local", "Clear"],
    colourNote: "A hot orange that moves, warm paper for reading and near-black for the night city.",
    colours: [
      { name: "Signal orange", hex: "#E8552B" },
      { name: "Flame", hex: "#FF6A13" },
      { name: "Warm paper", hex: "#FEF9F2" },
      { name: "Night", hex: "#16100D" },
    ],
    ideasTitle: "Less reading, more knowing.",
    ideas: [
      { kind: "App", title: "One story, one screen", text: "Nothing to scroll inside a story. Read it, swipe, and the next one is already there." },
      { kind: "Website", title: "The page builds a tower", text: "A crane lifts a building floor by floor while you read. By the last line the whole city stands." },
    ],
  },
  "jmj-logistics": {
    about: "JMJ Logistics Services is a courier company in London: same-day delivery, pallets, man and van, and careful handling for fragile loads.",
    character: ["Quick", "Clear", "Reliable"],
    colourNote: "Navy for trust and a bright blue for everything you can tap.",
    colours: [
      { name: "Signal blue", hex: "#1554E0" },
      { name: "Navy", hex: "#0A1633" },
      { name: "Mist", hex: "#E9F1FD" },
      { name: "White", hex: "#FFFFFF" },
    ],
    ideasTitle: "Made for people in a hurry.",
    ideas: [
      { kind: "Website", title: "The promise first", text: "“Same-day courier in London.” The headline is the service, so nobody has to search." },
      { kind: "Website", title: "One button that matters", text: "The quote button is on the first screen and comes back with every service." },
    ],
  },
  modtech: {
    about: "Modtech designs and builds machines for investment casting and robotic automation for foundries.",
    character: ["Precise", "Strong", "Modern"],
    colourNote: "Dark green and black like a control room, with one bright green for action.",
    colours: [
      { name: "Signal green", hex: "#1FBF7A" },
      { name: "Control black", hex: "#07130F" },
      { name: "Ice", hex: "#F1FBF7" },
    ],
    ideasTitle: "Big machines, small words.",
    ideas: [
      { kind: "Website", title: "Four words, two worlds", text: "Investment casting. Robotic automation. The first screen says what Modtech does in four words." },
      { kind: "Story", title: "The same voice on social media", text: "Posts pick up one machine or one question at a time, in the same plain words as the website." },
    ],
  },
  tattvamudra: {
    about: "Tattvamudra is a Vastu practice that advises homes, offices and factories.",
    character: ["Calm", "Warm", "Wise"],
    colourNote: "Ivory like paper, deep blue for the words and saffron for the moments that matter.",
    colours: [
      { name: "Ivory", hex: "#FBF6EC" },
      { name: "Deep blue", hex: "#16205C" },
      { name: "Saffron", hex: "#EE8F2B" },
      { name: "Temple red", hex: "#A5301F" },
    ],
    ideasTitle: "Stillness, on purpose.",
    ideas: [
      { kind: "Website", title: "Where space meets stillness", text: "The headline has room around it, because the subject is room." },
      { kind: "Website", title: "Circles like a floor plan", text: "Thin lines behind the text recall old drawings and stay almost invisible." },
    ],
  },
  "la-gajjar": {
    about: "La Gajjar, since 1935. The festive box carries its sweets to families, friends and partners at Diwali.",
    character: ["Festive", "Generous", "Rooted"],
    colourNote: "The colours of a Diwali evening: night purple, marigold, rani pink and the red of a new sari.",
    colours: [
      { name: "Night purple", hex: "#3A1266" },
      { name: "Marigold", hex: "#F7931E" },
      { name: "Rani pink", hex: "#E6227C" },
      { name: "Festive red", hex: "#E8324A" },
      { name: "Teal", hex: "#10A6A0" },
    ],
    ideasTitle: "Look closer at the lid.",
    ideas: [
      { kind: "Pack", title: "A rangoli of moments", text: "Every tile is a small picture of its own. Together they make one pattern." },
      { kind: "Pack", title: "A message on the side", text: "“Sweeten Your Diwali” is the line you read when the boxes are stacked." },
    ],
  },
  nafed: {
    about: "Nafed is a name people across India connect with food they can rely on. This is our packaging proposal for its namkeen range.",
    character: ["Trusted", "Simple", "Indian"],
    colourNote: "Green and red hold the name. Every product gets one deep colour.",
    colours: [
      { name: "Nafed green", hex: "#0F6B34" },
      { name: "Royal blue", hex: "#1B3E9B" },
      { name: "Turmeric", hex: "#EFA51E" },
      { name: "Violet", hex: "#4A1C86" },
      { name: "Maroon", hex: "#6B1526" },
    ],
    ideasTitle: "Old trust, new clothes.",
    ideas: [
      { kind: "Pack", title: "Colour finds the taste", text: "Blue for Sing Bhujia, yellow for Sev Mumura, violet for Aloo Sev, maroon for Ratlami Sev." },
      { kind: "Pack", title: "Two languages, one look", text: "English and Hindi stand together on the front, so more people can read the pack." },
    ],
  },
};
