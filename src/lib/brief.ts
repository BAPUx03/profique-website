import { z } from "zod";

export const projectTypes = ["Logo & identity", "Packaging", "Posters & social", "Films & reels", "Website", "Not sure yet"] as const;
// TODO: replace (placeholder ranges)
export const budgets = ["Under ₹2 lakh", "₹2–5 lakh", "₹5–15 lakh", "₹15 lakh+", "Not decided"] as const;
export const timelines = ["As soon as possible", "1–3 months", "3–6 months", "Flexible"] as const;

/** The rules of the brief form. */
export const briefSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(100),
  email: z.email("Enter a valid email address, like name@company.com.").max(200),
  company: z.string().trim().max(120),
  types: z.array(z.enum(projectTypes)).min(1, "Choose at least one."),
  budget: z.enum(budgets, "Choose a budget range."),
  timeline: z.enum(timelines, "Choose a timeline."),
  message: z.string().trim().min(20, "Tell us a little more, at least 20 characters.").max(4000),
});

export type Brief = z.infer<typeof briefSchema>;

/** The brief as a readable message, for WhatsApp and email. */
export function briefMessage(brief: Brief) {
  return [
    "New project brief",
    "",
    `Name: ${brief.name}`,
    `Email: ${brief.email}`,
    brief.company ? `Company: ${brief.company}` : null,
    `Needs: ${brief.types.join(", ")}`,
    `Budget: ${brief.budget}`,
    `Timeline: ${brief.timeline}`,
    "",
    brief.message,
  ]
    .filter((line) => line !== null)
    .join("\n");
}
