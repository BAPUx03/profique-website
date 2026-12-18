export interface TitledText {
  title: string;
  text: string;
}

export interface Role {
  title: string;
  type: string;
  location: string;
  summary: string;
  expectations: string[];
}

// TODO: replace (placeholder values)
export const values: TitledText[] = [
  { title: "Clarity first", text: "If a customer needs it explained twice, we have not finished the work." },
  { title: "Fewer, better", text: "One strong idea carried through beats ten that compete for attention." },
  { title: "Made to last", text: "We design systems that still hold when trends, teams and channels change." },
  { title: "Say it straight", text: "You hear what we think early, while there is still time to act on it." },
];

// TODO: replace (placeholder perks, confirm before publishing)
export const perks: TitledText[] = [
  { title: "Small teams", text: "You work with the people who make the decisions, every day." },
  { title: "Real ownership", text: "Your name is on the work, and so is your judgement." },
  { title: "Time to learn", text: "Room in the calendar for courses, side studies and experiments." },
  { title: "Flexible days", text: "Work where you think best. Meet when it makes the work better." },
];

// TODO: replace (placeholder roles, none of these are live openings)
export const roles: Role[] = [
  {
    title: "Brand Designer",
    type: "Full time",
    location: "India, hybrid",
    summary: "You turn strategy into identity systems that work on every surface, from pack to product.",
    expectations: ["A portfolio with complete identity systems", "Strong typography", "Comfort presenting your own work"],
  },
  {
    title: "Creative Developer",
    type: "Full time",
    location: "Remote, India",
    summary: "You build fast, accessible websites where the motion feels considered.",
    expectations: ["Solid TypeScript and React", "Experience with GSAP or similar", "Care for performance and accessibility"],
  },
  {
    title: "Brand Strategist",
    type: "Contract",
    location: "India, hybrid",
    summary: "You find the position a business can own and write it so clearly that everyone can use it.",
    expectations: ["Research and workshop experience", "Clear, short writing", "Curiosity about how businesses work"],
  },
];

// TODO: replace (placeholder pricing copy)
export const pricing: TitledText[] = [
  { title: "Fixed scope", text: "One clear price for a defined project. Best when you know what you need." },
  { title: "Monthly partnership", text: "A dedicated team for ongoing work, planned together every month." },
  { title: "Short sprint", text: "A focused burst to answer one question, such as a name, a position or a prototype." },
];

// TODO: replace (placeholder answers, confirm before publishing)
export const faqs: TitledText[] = [
  { title: "How long does a brand project take?", text: "It depends on scope. We agree a timeline in the brief, before any work starts, and share progress every week." },
  { title: "Do you work with new companies?", text: "Yes. Early is a good time to get the position and the name right, because everything else builds on them." },
  { title: "Can you work with our in-house team?", text: "Yes. We often set the direction and build the system, then train your team to run it." },
  { title: "What do you need from us to begin?", text: "One decision maker, honest answers and whatever you already know about your customers." },
];
