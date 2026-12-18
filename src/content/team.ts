import type { TeamMember } from "./types";

// TODO: replace (whole list, names and roles are placeholder)
export const team: TeamMember[] = [
  { name: "Maya Iyer", role: "Founder, Strategy", portrait: { src: "/placeholders/team-1.svg", alt: "Portrait placeholder, Maya Iyer" } },
  { name: "Rohan Desai", role: "Creative Director", portrait: { src: "/placeholders/team-2.svg", alt: "Portrait placeholder, Rohan Desai" } },
  { name: "Nisha Kapoor", role: "Head of Design", portrait: { src: "/placeholders/team-3.svg", alt: "Portrait placeholder, Nisha Kapoor" } },
  { name: "Arjun Menon", role: "Lead Developer", portrait: { src: "/placeholders/team-4.svg", alt: "Portrait placeholder, Arjun Menon" } },
  { name: "Tara Singh", role: "Motion Designer", portrait: { src: "/placeholders/team-5.svg", alt: "Portrait placeholder, Tara Singh" } },
  { name: "Ishaan Bose", role: "Account Lead", portrait: { src: "/placeholders/team-6.svg", alt: "Portrait placeholder, Ishaan Bose" } },
];

/** Culture marquee portraits. TODO: replace with real studio photography. */
export const culturePortraits = Array.from({ length: 8 }, (_, index) => ({
  src: `/placeholders/culture-${index + 1}.svg`,
  alt: `Studio photo placeholder ${index + 1}`,
}));
