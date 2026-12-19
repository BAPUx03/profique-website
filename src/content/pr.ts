import { reels, type Reel } from "./reels";

export interface PrGroup {
  name: string;
  /** What kind of work it is, in a few words. */
  kind: string;
  note: string;
  made: string[];
  reels: Reel[];
}

const from = (...handles: string[]) => reels.filter((reel) => handles.includes(reel.handle));

/* PR and marketing work, client by client. The reels themselves live in reels.ts. */
export const prGroups: PrGroup[] = [
  {
    name: "Maulik Patel, BJP",
    kind: "Political communication",
    note: "Reels for Maulik Patel’s public page: a rally filmed on the road, government work explained, and a news update turned into a quick visual. Made in Gujarati, for the people who follow the page.",
    made: ["Rally film", "Explainer reel", "News update"],
    reels: from("maulikpatelofficial"),
  },
  {
    name: "Real estate",
    kind: "Property marketing",
    note: "Property is a big decision, so each reel keeps to one topic: what a budget buys in Ahmedabad, news from every city, or homes that are ready to move into.",
    made: ["Property reels", "Market updates", "Expert quotes"],
    reels: from("elite_amdavad", "jitendra.pareek.luxury.realty", "propshort.official"),
  },
  {
    name: "Education & finance",
    kind: "Awareness content",
    note: "Studying abroad and mutual funds both sound hard. Each reel takes one topic at a time and keeps the words plain.",
    made: ["Awareness series", "Topic explainers"],
    reels: from("skychoiceinternational", "thegrowthlab26"),
  },
  {
    name: "Company & events",
    kind: "Brand presence",
    note: "The people behind a company are often its best story: a festive season, a team day, an event on campus.",
    made: ["Event coverage", "Team stories", "Festive posts"],
    reels: from("subsince", "solvexsolutions"),
  },
];
