export interface ProcessPhase {
  index: string;
  title: string;
  summary: string;
  detail: string;
  outputs: string[];
}

// TODO: replace (whole list, all copy below is placeholder)
export const processPhases: ProcessPhase[] = [
  {
    index: "01",
    title: "Discover",
    summary: "We listen before we draw. Interviews, audits and a hard look at the category you compete in.",
    detail:
      "We speak with your team and your customers, then study what everyone else in the category is saying. You get an honest picture of where the brand stands today and where the open ground is.",
    outputs: ["Stakeholder interviews", "Category audit", "Customer insight summary"],
  },
  {
    index: "02",
    title: "Define",
    summary: "One position, one promise, one brief. Everyone agrees on the direction before design starts.",
    detail:
      "We turn the findings into a position you can defend. The brief is short and specific, and it becomes the yardstick for every design decision that follows.",
    outputs: ["Brand position", "Messaging framework", "Creative brief"],
  },
  {
    index: "03",
    title: "Design",
    summary: "We build the system in the open. Fewer options, stronger reasons and regular working sessions.",
    detail:
      "You see the work early and often. We test ideas where they will live, on packs, on phones and on walls, and keep only what holds up.",
    outputs: ["Identity system", "Key applications", "Interactive prototypes"],
  },
  {
    index: "04",
    title: "Deliver",
    summary: "Files, guidelines, code and training. Your team leaves with everything needed to run the brand.",
    detail:
      "We finish the details, prepare production files and build what needs building. Then we stay close through launch so the system survives contact with the real world.",
    outputs: ["Production files", "Brand guidelines", "Launch support"],
  },
];
