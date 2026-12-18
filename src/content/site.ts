import type { NavItem, Social } from "./types";

/* Site-wide settings. Contact details come from the studio's client portfolio PDF. */

export const site = {
  name: "PROFIQUE",
  // The final domain if it is set, else the address Vercel gives the live site.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  /** The brand line, used in the hero, the home page title and the social image. */
  tagline: "Make it unmistakable.",
  description:
    "PROFIQUE is a brand and creative studio in India. Packaging, posters, logos, films and websites for food, snack and drinks brands, and for anyone who wants to be noticed.",
  heroStatement: "Packaging, posters, logos and films for brands that want to be noticed, picked up and remembered.",
  email: "pruthvirajsinh.biz@gmail.com",
  phone: "+91 70165 92727",
  whatsapp: "https://wa.me/917016592727",
  // TODO: replace with the full studio address
  address: "India",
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

export const socials: Social[] = [
  { label: "Instagram", href: "https://www.instagram.com/pruthvirajsinh__makwana/" },
  { label: "WhatsApp", href: site.whatsapp },
];

/** Names in the marquee under the hero. */
export const brands: string[] = [
  "Krinks Originals",
  "Samrat Namkeen",
  "Frylo",
  "Dhaasu",
  "Revolt",
  "Pick & Bite",
  "Sky Choice International",
  "Jupi Food",
  "Jhatpat Tadka",
];

export const manifesto =
  "We do not treat design as decoration. Every pack, poster and film is built around what people need to notice, understand and do next.";
