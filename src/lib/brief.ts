import { z } from "zod";

export const projectTypes = ["Logo & identity", "Packaging", "Posters & social", "Films & reels", "Website or app", "PR & marketing", "Not sure yet"] as const;
export const timelines = ["As soon as possible", "1–3 months", "3–6 months", "Flexible"] as const;

/** The rules of the brief form. */
export const briefSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(100),
  email: z.email("Enter a valid email address, like name@company.com.").max(200),
  phone: z.union([z.literal(""), z.string().trim().regex(/^\+?[\d\s()-]{8,20}$/, "Enter a phone number, like +91 98765 43210.")]),
  company: z.string().trim().max(120),
  types: z.array(z.enum(projectTypes)).min(1, "Choose at least one."),
  timeline: z.enum(timelines, "Choose a timeline."),
  message: z.string().trim().min(20, "Tell us a little more, at least 20 characters.").max(4000),
});

export type Brief = z.infer<typeof briefSchema>;

/** What the form sends to the server. "extra" is hidden from people and stays empty. */
export const leadSchema = briefSchema.extend({ extra: z.string().max(200).default("") });

/** The brief as a readable message, for WhatsApp and email. */
export function briefMessage(brief: Brief) {
  return [
    "New project brief",
    "",
    `Name: ${brief.name}`,
    `Email: ${brief.email}`,
    brief.phone ? `Phone: ${brief.phone}` : null,
    brief.company ? `Company: ${brief.company}` : null,
    `Needs: ${brief.types.join(", ")}`,
    `Timeline: ${brief.timeline}`,
    "",
    brief.message,
  ]
    .filter((line) => line !== null)
    .join("\n");
}
