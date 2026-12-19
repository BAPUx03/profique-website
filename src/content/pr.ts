import { reels, type Reel } from "./reels";

export interface PrGroup {
  name: string;
  /** What kind of work it is, in a few words. */
  kind: string;
  /** One line for the top of the full view. */
  summary: string;
  /** Background of the card. */
  background: string;
  note: string;
  made: string[];
  reels: Reel[];
}

const from = (...handles: string[]) => reels.filter((reel) => handles.includes(reel.handle));

/* PR and marketing work, client by client. The reels themselves live in reels.ts. */
export const prGroups: PrGroup[] = [
  {
    name: "Maulik Patel",
    kind: "Public communication",
    summary: "Public life, told in short films.",
    background: "linear-gradient(135deg, #ffb566 0%, #f2701d 100%)",
    note: "Reels for Maulik Patel’s public page: a rally filmed on the road, government work explained, and a news update turned into a quick visual. Made in Gujarati, for the people who follow the page.",
    made: ["Rally film", "Explainer reel", "News update"],
    reels: from("maulikpatelofficial"),
  },
  {
    name: "Real estate",
    kind: "Property marketing",
    summary: "One property question, one clear answer.",
    background: "linear-gradient(135deg, #3b4a66 0%, #141c2b 100%)",
    note: "Property is a big decision, so each reel keeps to one topic: what a budget buys in Ahmedabad, news from every city, or homes that are ready to move into.",
    made: ["Property reels", "Market updates", "Expert quotes"],
    reels: from("elite_amdavad", "jitendra.pareek.luxury.realty", "propshort.official"),
  },
  {
    name: "Education & finance",
    kind: "Awareness content",
    summary: "Big decisions, explained in plain words.",
    background: "linear-gradient(135deg, #5d7bff 0%, #1b2f9e 100%)",
    note: "Studying abroad and mutual funds both sound hard. Each reel takes one topic at a time and keeps the words plain.",
    made: ["Awareness series", "Topic explainers"],
    reels: from("skychoiceinternational", "thegrowthlab26"),
  },
  {
    name: "Company & events",
    kind: "Brand presence",
    summary: "The people behind the company, in front of the camera.",
    background: "linear-gradient(135deg, #d3f0e6 0%, #86c9b5 100%)",
    note: "The people behind a company are often its best story: a festive season, a team day, an event on campus.",
    made: ["Event coverage", "Team stories", "Festive posts"],
    reels: from("subsince", "solvexsolutions"),
  },
];
