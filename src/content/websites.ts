import type { WebShots } from "./types";

const shots = (name: string) => ({ desktop: `/work/web/${name}-desktop.webp`, phone: `/work/web/${name}-phone.webp` });

/** Websites by project. The pictures are screenshots of the real pages. */
export const websites: Record<string, WebShots> = {
  "jmj-logistics": { ...shots("jmj"), address: "jmjlogisticsservice.co.uk", url: "https://jmjlogisticsservice.co.uk", background: "linear-gradient(135deg, #1f6bff 0%, #0a1c4a 100%)", note: "A courier company in London. Services, areas and a quote in a few taps." },
  modtech: { ...shots("modtech"), address: "Modtech", background: "linear-gradient(135deg, #18c07a 0%, #06281c 100%)", note: "Investment casting machines and robotics, explained clearly. We also run the social media." },
  tattvamudra: { ...shots("tattva"), address: "tattvamudra.com", url: "https://tattvamudra.com", background: "linear-gradient(135deg, #f2b65a 0%, #8c2f1c 100%)", note: "A calm home for a Vastu practice, with booking always close." },
  dhaasu: { ...shots("dhaasu"), address: "Dhaasu", background: "linear-gradient(135deg, #ff3b30 0%, #8f0f2b 100%)", note: "The snack range online, as loud and yellow as it is in the shop." },
};
