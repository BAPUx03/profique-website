import type { NavItem, Social } from "./types";

/* Site-wide settings. */

const WHATSAPP = "https://wa.me/919328749659";

export const site = {
  name: "PROFIQUE",
  // The final domain if it is set, else the address Vercel gives the live site.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  /** The brand line, used in the hero, the home page title and the social image. */
  tagline: "Make it unmistakable.",
  description:
    "PROFIQUE is a brand and creative studio in India. We design logos, packaging, posters, films and websites for food, snack and drinks brands, and for anyone who wants to be noticed.",
  heroStatement: "Packaging, posters, logos and films for brands that want to be noticed, picked up and remembered.",
  email: "connect@profique.in",
  phone: "+91 93287 49659",
  /** For messages the visitor has written. Add ?text= with the message. */
  whatsapp: WHATSAPP,
  /** Opens a chat with a short first message, ready to send. */
  whatsappHello: `${WHATSAPP}?text=${encodeURIComponent("Hi PROFIQUE! I have a project in mind. Can we talk?")}`,
  // TODO: replace with the full studio address
  address: "India",
  location: "Based in India",
} as const;

export const navItems: NavItem[] = [
  { label: "Work", href: "/work" },
  { label: "PR", href: "/pr" },
  { label: "Services", href: "/services" },
  { label: "Process", href: "/process" },
  { label: "About", href: "/about" },
  { label: "Journal", href: "/journal" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const socials: Social[] = [
  { label: "WhatsApp", href: site.whatsappHello },
];

/** Names in the marquee under the hero. */
export const brands: string[] = [
  "Pick & Bite",
  "Dhaasu",
  "Krinks Originals",
  "Gulaloo",
  "Revolt",
  "PropShort",
  "Sky Choice International",
  "Frylo",
  "JMJ Logistics",
  "Jupi Food",
  "Modtech",
  "Tattvamudra",
  "Samrat Namkeen",
  "La Gajjar",
  "Jhatpat Tadka",
];

export const manifesto =
  "Good design is not decoration. Every pack, poster and film we make helps people notice a brand, understand it and choose it.";
