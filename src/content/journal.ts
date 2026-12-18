import type { JournalPost } from "./types";

/*
 * Placeholder journal posts. Titles, excerpts and bodies are original placeholder copy (TODO: replace).
 */

// TODO: replace (whole list, all copy below is placeholder)
export const journal: JournalPost[] = [
  {
    // TODO: replace
    slug: "why-brands-need-a-point-of-view",
    title: "Why brands need a point of view",
    category: "Strategy",
    year: 2026,
    excerpt: "Neutral brands disappear. A clear point of view is the cheapest differentiator you will ever buy.",
    body: [
      { type: "p", text: "Most brands try to be liked by everyone, so they end up remembered by no one." },
      { type: "h2", text: "A point of view is a decision" },
      { type: "p", text: "It says what you believe and what you will not do. That decision is uncomfortable, and it is the reason it works." },
      { type: "quote", text: "If your brand could belong to any company, it belongs to none." },
      { type: "list", items: ["Say what you stand for", "Say what you refuse", "Repeat it everywhere"] },
    ],
    cover: { src: "/placeholders/journal-1.svg", alt: "Journal cover: point of view" },
  },
  {
    // TODO: replace
    slug: "designing-for-the-shelf",
    title: "Designing for the shelf, not the screen",
    category: "Packaging",
    year: 2026,
    excerpt: "A package has three seconds to earn attention. Here is how we design for that window.",
    body: [
      { type: "p", text: "Shelves are crowded and shoppers are distracted. The design has to work at a glance." },
      { type: "h2", text: "Three seconds, three questions" },
      { type: "p", text: "What is it, who is it for and why should I pick it up? If the pack cannot answer those, nothing else matters." },
    ],
    cover: { src: "/placeholders/journal-2.svg", alt: "Journal cover: shelf design" },
  },
  {
    // TODO: replace
    slug: "the-brief-that-saves-months",
    title: "The brief that saves months",
    category: "Process",
    year: 2025,
    excerpt: "A good brief is short, honest and written before anyone opens a design tool.",
    body: [
      { type: "p", text: "Most projects lose time at the start. The brief is where that time is either saved or wasted." },
      { type: "list", items: ["The problem in one sentence", "The audience, named", "What success looks like", "What is off the table"] },
    ],
    cover: { src: "/placeholders/journal-3.svg", alt: "Journal cover: the brief" },
  },
  {
    // TODO: replace
    slug: "motion-with-restraint",
    title: "Motion with restraint",
    category: "Digital",
    year: 2025,
    excerpt: "Animation should explain, guide and reward. When it does everything at once, it explains nothing.",
    body: [
      { type: "p", text: "The best motion is noticed only after it has done its job. Calm space, then one burst, then calm again." },
    ],
    cover: { src: "/placeholders/journal-4.svg", alt: "Journal cover: motion" },
  },
  {
    // TODO: replace
    slug: "small-studios-big-work",
    title: "Small studios, big work",
    category: "Culture",
    year: 2025,
    excerpt: "Why a small team of senior people often beats a large agency on craft and speed.",
    body: [
      { type: "p", text: "Fewer hands means fewer handoffs, and fewer handoffs means the idea survives the trip to the finish line." },
    ],
    cover: { src: "/placeholders/journal-5.svg", alt: "Journal cover: small studios" },
  },
  {
    // TODO: replace
    slug: "measuring-brand-health",
    title: "Measuring brand health without the noise",
    category: "Strategy",
    year: 2024,
    excerpt: "Three signals that tell you more than any vanity metric, and how to track them.",
    body: [
      { type: "p", text: "Recall, consistency and preference show whether the brand is working. Follower counts rarely do." },
    ],
    cover: { src: "/placeholders/journal-6.svg", alt: "Journal cover: brand health" },
  },
];

export function getJournalPost(slug: string): JournalPost | undefined {
  return journal.find((post) => post.slug === slug);
}
