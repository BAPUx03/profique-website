import type { JournalPost } from "./types";

/*
 * Journal posts.
 */

export const journal: JournalPost[] = [
  {
    slug: "why-brands-need-a-point-of-view",
    title: "Why brands need a point of view",
    category: "Strategy",
    year: 2026,
    excerpt: "A brand that tries to please everyone is easy to forget. Here is how to choose what yours stands for.",
    body: [
      { type: "p", text: "Most brands try to be liked by everyone, so they end up remembered by no one. Their packs, posts and promises could belong to any other company in the same shop." },
      { type: "h2", text: "A point of view is a decision" },
      { type: "p", text: "It says what you believe and what you will not do. Pick & Bite is a good example from our own work. The brand is built around a bear who is hard to impress and only keeps snacks worth coming back to. That one thought decides the logo, the pack and the way the brand talks." },
      { type: "quote", text: "If your brand could belong to any company, it belongs to none." },
      { type: "h2", text: "How to find yours" },
      { type: "list", items: ["Write down what you do differently, in one sentence", "Decide what you will say no to", "Use the same thought on the pack, the poster and the post"] },
      { type: "p", text: "Then repeat it. You will get bored of the idea long before your customers have even noticed it." },
    ],
    cover: { src: "/placeholders/journal-1.svg", alt: "Journal cover: point of view" },
  },
  {
    slug: "designing-for-the-shelf",
    title: "Designing for the shelf, not the screen",
    category: "Packaging",
    year: 2026,
    excerpt: "A shopper gives a pack only a moment. Here is how we design for it.",
    body: [
      { type: "p", text: "On a screen a pack design is large, bright and alone. In a shop it is small, badly lit and surrounded by others. So we judge every design in the second place, not the first." },
      { type: "h2", text: "Three questions a pack must answer" },
      { type: "list", items: ["What is it?", "Which flavour is it?", "Why should I pick this one?"] },
      { type: "p", text: "If the front cannot answer these at a glance, extra details will not help. They only make the answer harder to find." },
      { type: "h2", text: "One colour, one flavour" },
      { type: "p", text: "For Dhaasu, every flavour has its own strong colour. A child can ask for the pack without reading its name. The colour does its work before the words do." },
      { type: "h2", text: "A simple test" },
      { type: "p", text: "Place a small print of your pack between its competitors and step back three metres. If you can still find it and name it, the design is working." },
    ],
    cover: { src: "/placeholders/journal-2.svg", alt: "Journal cover: shelf design" },
  },
  {
    slug: "the-brief-that-saves-months",
    title: "The brief that saves months",
    category: "Process",
    year: 2025,
    excerpt: "A good brief is short, honest and written before anyone starts designing.",
    body: [
      { type: "p", text: "Many projects lose their time at the very start. The work begins, the opinions arrive, and only then does everyone notice that they wanted different things. A one-page brief prevents most of that." },
      { type: "h2", text: "What to write down" },
      { type: "list", items: ["The problem, in one sentence", "The people you want to reach", "Where the design will be used", "What must stay and what can change", "The launch date and who gives the final yes"] },
      { type: "h2", text: "Be honest about the hard parts" },
      { type: "p", text: "Tell your designer what has not worked before and what worries you. It is far more useful than a list of adjectives like modern, premium and clean." },
      { type: "quote", text: "One person who can decide is worth more than ten who can comment." },
      { type: "p", text: "If you are not sure how to begin, use the brief form on our contact page. It asks for the basics in four short steps." },
    ],
    cover: { src: "/placeholders/journal-3.svg", alt: "Journal cover: the brief" },
  },
  {
    slug: "motion-with-restraint",
    title: "Motion with restraint",
    category: "Digital",
    year: 2025,
    excerpt: "Animation should help people understand something. When everything moves, nothing is noticed.",
    body: [
      { type: "p", text: "Movement is the fastest way to catch the eye. That is also why it is easy to overdo. If the logo, the text and the background all move at once, people do not know where to look." },
      { type: "h2", text: "Give every movement a job" },
      { type: "list", items: ["Show what to look at first", "Explain how something works", "Confirm that a tap or a click worked"] },
      { type: "p", text: "If a movement does none of these, we take it out and look again. Most of the time the design gets better." },
      { type: "h2", text: "Calm, then one strong moment" },
      { type: "p", text: "The same is true for films. A quiet opening makes the big moment feel bigger. In a short reel, one clear surprise is worth more than five quick effects." },
      { type: "p", text: "Good motion also respects people who prefer less of it. This website keeps still for visitors who have switched animations off on their device." },
    ],
    cover: { src: "/placeholders/journal-4.svg", alt: "Journal cover: motion" },
  },
  {
    slug: "small-studios-big-work",
    title: "Small studios, big work",
    category: "Culture",
    year: 2025,
    excerpt: "What changes when you talk directly to the people who design your brand.",
    body: [
      { type: "p", text: "In a large set-up, an idea passes through many hands. Each one explains it to the next, and a little is lost every time. In a small studio the person who hears your problem is close to the person who solves it." },
      { type: "h2", text: "What you gain" },
      { type: "list", items: ["Fewer handovers, so less is lost on the way", "Quicker answers to simple questions", "One idea carried through the logo, the pack and the film"] },
      { type: "h2", text: "What it asks from you" },
      { type: "p", text: "A small team cannot do everything at once, so planning matters. Share your launch date early, keep feedback in one place and choose one person to approve the work." },
      { type: "p", text: "In return you get a team that knows your brand well and does not need a fresh introduction for every new job." },
    ],
    cover: { src: "/placeholders/journal-5.svg", alt: "Journal cover: small studios" },
  },
  {
    slug: "measuring-brand-health",
    title: "Measuring brand health without the noise",
    category: "Strategy",
    year: 2024,
    excerpt: "Follower counts look nice. These three questions tell you more about your brand.",
    body: [
      { type: "p", text: "Likes and followers are easy to count, so they get most of the attention. They say little about whether people remember your brand when they are standing in a shop." },
      { type: "h2", text: "Do people remember you?" },
      { type: "p", text: "Ask ten customers to name three brands in your category. Do not mention your own first. Notice if you are on the list, and which words they use." },
      { type: "h2", text: "Do you look like one brand?" },
      { type: "p", text: "Put your pack, your last nine posts and your shop sign side by side. Cover the logo. If they could come from three different companies, start there." },
      { type: "h2", text: "Do people choose you again?" },
      { type: "p", text: "Talk to the shopkeepers who sell your product. They know what people ask for by name and what they come back for." },
      { type: "p", text: "Ask the same questions every few months and write the answers down. The change over time matters more than any single result." },
    ],
    cover: { src: "/placeholders/journal-6.svg", alt: "Journal cover: brand health" },
  },
];

export function getJournalPost(slug: string): JournalPost | undefined {
  return journal.find((post) => post.slug === slug);
}
