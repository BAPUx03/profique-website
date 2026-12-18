import type { NavItem, Result, Social } from "./types";

/*
 * Site-wide settings. Every value marked TODO is placeholder and must be replaced before launch.
 */

export const site = {
  name: "PROFIQUE",
  // TODO: replace (production domain, also read from NEXT_PUBLIC_SITE_URL)
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // TODO: replace (one-line positioning used in metadata and the hero)
  tagline: "Brand & creative studio, India",
  // TODO: replace
  description:
    "PROFIQUE is a brand and creative studio. Strategy, identity and digital experiences for companies that refuse to blend in.",
  // TODO: replace
  heroStatement: "Strategy, identity and digital experiences for companies that refuse to blend in.",
  // TODO: replace
  email: "hello@profique.com",
  // TODO: replace
  phone: "+91 00000 00000",
  // TODO: replace
  address: "Address line placeholder, City, India",
  location: "Based in India",
} as const;

export const navItems: NavItem[] = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Process", href: "/process" },
  { label: "About", href: "/about" },
  { label: "Journal", href: "/journal" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

// TODO: replace all social URLs with the real profiles
export const socials: Social[] = [
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Behance", href: "#" },
  { label: "Dribbble", href: "#" },
];

/** Placeholder recognition items for the hero marquee. TODO: replace with real awards and clients. */
export const recognition: string[] = [
  "Awwwards Nominee", // TODO: replace
  "Brand Partner 2026", // TODO: replace
  "Packaging Design Shortlist", // TODO: replace
  "Studio of the Year, Placeholder", // TODO: replace
  "Identity Award, Placeholder", // TODO: replace
  "Digital Craft Finalist", // TODO: replace
  "Editorial Mention", // TODO: replace
  "Independent Studio Badge", // TODO: replace
  "Client Choice 2025", // TODO: replace
  "Motion Design Selection", // TODO: replace
];

// TODO: replace
export const manifesto =
  "We are a studio of strategists, designers and builders. We turn complicated businesses into brands people instantly understand — and remember.";

/** Placeholder studio numbers. TODO: replace with verified figures before launch. */
export const studioStats: Result[] = [
  { value: 120, suffix: "+", label: "projects" }, // TODO: replace
  { value: 8, label: "years" }, // TODO: replace
  { value: 40, suffix: "+", label: "brands" }, // TODO: replace
];

/** Placeholder figures. TODO: replace with verified figures before launch. */
export const numbers: Result[] = [
  { value: 120, suffix: "+", label: "Projects delivered" }, // TODO: replace
  { value: 8, suffix: "+", label: "Years" }, // TODO: replace
  { value: 14, suffix: "+", label: "Industries" }, // TODO: replace
  { value: 25, suffix: "+", label: "Repeat clients" }, // TODO: replace
];
