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

export const values: TitledText[] = [
  { title: "Clarity first", text: "If a customer needs it explained twice, we have not finished the work." },
  { title: "Fewer, better", text: "One strong idea carried through beats ten that compete for attention." },
  { title: "Made to last", text: "We design brands that still look right when trends change and the range grows." },
  { title: "Say it straight", text: "You hear what we think early, while there is still time to act on it." },
];

export const perks: TitledText[] = [
  { title: "Small teams", text: "You work with the people who make the decisions, every day." },
  { title: "Real ownership", text: "Your name is on the work, and so is your judgement." },
  { title: "Time to learn", text: "Room in the calendar for courses, side studies and experiments." },
  { title: "Flexible days", text: "Work where you think best. Meet when it makes the work better." },
];

/** Add a role here only when the job is really open. The page shows an open invitation while this is empty. */
export const roles: Role[] = [];

export const waysToWork: TitledText[] = [
  { title: "Fixed scope", text: "A defined project from start to finish, such as a new identity or a pack range. Best when you know what you need." },
  { title: "Monthly partnership", text: "Regular design work every month, such as posts, posters and new packs, planned together." },
  { title: "Short sprint", text: "A short, focused project for one need, such as a logo, a launch poster or a single pack." },
];

export const faqs: TitledText[] = [
  { title: "How long does a brand project take?", text: "It depends on what you need. We agree on a timeline in writing before any work starts, and share progress along the way." },
  { title: "Do you work with new companies?", text: "Yes. The start is a good time to get the name, the logo and the first pack right, because everything else builds on them." },
  { title: "Can you work with our in-house team?", text: "Yes. We can set the direction and hand over clear files and guidelines, so your team can carry on from there." },
  { title: "What do you need from us to begin?", text: "A few details about your product, your customers and your timeline. If you have a logo, old packs or photos, send those too." },
  { title: "How do we start?", text: "Send a brief from the contact page, message us on WhatsApp or write to connect@profique.in. We usually reply within 24 hours." },
];
