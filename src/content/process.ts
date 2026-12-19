export interface ProcessPhase {
  index: string;
  title: string;
  summary: string;
  detail: string;
  outputs: string[];
}

export const processPhases: ProcessPhase[] = [
  {
    index: "01",
    title: "Discover",
    summary: "We listen before we draw. Your product, your customers and the brands you sit next to on the shelf.",
    detail:
      "We talk with you about the product, the people who buy it and where it is sold. Then we look at what other brands in the same space are doing. You get an honest picture of where your brand stands and where it can be different.",
    outputs: ["A conversation about your brand", "A look at your market", "A summary of what we found"],
  },
  {
    index: "02",
    title: "Define",
    summary: "One idea, one promise, one brief. We agree on the direction before any design starts.",
    detail:
      "We turn what we learned into one clear idea for the brand. The brief is short and specific. It also covers the scope and the timeline, so nothing comes as a surprise later.",
    outputs: ["The main brand idea", "Scope and timeline", "A written creative brief"],
  },
  {
    index: "03",
    title: "Design",
    summary: "You see the work early and often. Fewer options, better reasons and regular feedback.",
    detail:
      "We share ideas early and explain the thought behind each one. We try them where they will really be seen, on packs, on phones and on walls, and keep only what works there.",
    outputs: ["Design directions", "Mock-ups on real products", "The refined final design"],
  },
  {
    index: "04",
    title: "Deliver",
    summary: "Final files, clear guidelines and support at launch. Everything your team and your printer need.",
    detail:
      "We finish the details and prepare every file for print, social media or the web. A short guide shows how to use the design, and we stay close through the launch in case something needs a change.",
    outputs: ["Files for print and screen", "Brand guidelines", "Support at launch"],
  },
];
