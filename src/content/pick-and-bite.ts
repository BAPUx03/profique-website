import { cut } from "./art";
import type { BrandStory } from "./types";

/* Words and pictures come from the studio's own "The Orange Pantry" brand story for Pick & Bite. */

const picture = (number: number, alt: string) => ({ src: `/work/pb-story/0${number}.webp`, alt, width: 1536, height: 1024 });

/** The khakhra label, laid flat. */
export const khakhraLabel = {
  src: "/work/khakhra/label.webp",
  alt: "Pick & Bite Mini Khakhra on Repeat label: the bear as a DJ with a khakhra for a record, and the line Big beats. Good eats.",
  width: 2000,
  height: 747,
};

export const pickAndBiteStory: BrandStory = {
  theme: { main: "#ff7a32", ink: "#4b2038", paper: "#fff1d6", frame: "arch" },
  title: "The Orange Pantry",
  tagline: "Goodness worth a bite",
  intro: "An orange door. A familiar face. A world of good things to pick. We wrote the story, drew the bear and carried both onto the packs.",
  logo: cut("pb-logo-plum", "Pick & Bite logo: the bear in amber glasses above the name"),
  packaging: {
    title: "Khakhra on repeat.",
    text: "Our pack for the mini khakhra. The bear turns DJ and the khakhra becomes his record: round, golden and made to play again. Big beats. Good eats.",
    label: khakhraLabel,
    tubAlt: "Mini khakhra tub with the Khakhra on Repeat label, turning",
    details: [
      { name: "The record", text: "The khakhra itself sits on the turntable, so you see the food first." },
      { name: "The DJ", text: "The same choosy bear, same amber glasses, now with headphones." },
      { name: "The wave", text: "The cream lines run all the way around and meet without a seam." },
      { name: "The name", text: "Big soft letters in cream and plum that read from across the shop." },
    ],
  },
  chapters: [
    {
      title: "The choosy bear.",
      text: "At the end of a little lane lived a bear who was hard to hurry and harder to impress. He kept an almost empty cupboard. He was saving the shelves for things worth coming back to.",
      line: "Easygoing about life. Particular about his snacks.",
      image: picture(1, "The bear tries a makhana beside his almost empty cupboard"),
    },
    {
      title: "A shelf of favourites.",
      text: "First came a bowl of makhana. Then a crisp little khakhra. Soon every shelf had a favourite, and visitors began asking one question: “What would you pick?”",
      line: "Good taste has a way of bringing people in.",
      image: picture(2, "The bear at his counter with khakhra, makhana and full shelves"),
    },
    {
      title: "The orange door opens.",
      text: "So he painted the door orange and opened his pantry. Come in. Pick something you love. Take a bite. He called it Pick & Bite. Now every pack is a little door to his world.",
      line: "Welcome to the Orange Pantry.",
      image: picture(3, "The bear welcomes visitors in front of the open orange pantry"),
    },
  ],
  mascot: {
    title: "Meet your host.",
    text: "Curious enough to try. Choosy enough to have favourites. Generous enough to pass them around. The amber glasses never change, so he is himself in every scene.",
    poses: [
      { name: "Choose", text: "For makhana, and the story of finding a favourite.", image: cut("pb-bear-choose", "The bear picks a makhana from his bowl") },
      { name: "Taste", text: "For new flavours and a closer look at the snack.", image: cut("pb-bear-taste", "The bear bites into a khakhra") },
      { name: "Enjoy", text: "For khakhra and easygoing everyday moments.", image: cut("pb-bear-enjoy", "The bear lies back and holds up a khakhra") },
    ],
  },
  voice: {
    title: "Speak like someone with good taste.",
    lines: [
      { name: "Warm", quote: "Come on in.", text: "A welcome without a sales pitch." },
      { name: "Playful", quote: "What would you pick?", text: "A question people can answer." },
      { name: "Clear", quote: "Meet our makhana.", text: "Say what the product is." },
    ],
  },
};
