import type { TitledText } from "./company";

/* Plain-language pages that describe how this site really works. Keep them in step with src/app/api/lead. */

export const privacy: TitledText[] = [
  {
    title: "What we collect",
    text: "When you send the brief form, we receive what you typed: your name, email, project details and, if you add them, your phone number and company. Nothing is sent before you press the button on the last step. If the form cannot reach us, it offers WhatsApp or email instead.",
  },
  {
    title: "How we use it",
    text: "We use your details to send you a confirmation, to reply and to prepare for a possible project. We do not sell them.",
  },
  {
    title: "Other services",
    text: "Briefs are stored with Supabase, and our emails are sent through Brevo. Both process the details for us. Instagram reels load only after you tap one, and Instagram’s own privacy policy applies from that moment. WhatsApp and email work under the terms of their own providers.",
  },
  {
    title: "Your choices",
    text: "You can ask us to show, correct or delete the messages you have sent us. Write to us using the details on the contact page.",
  },
];

export const terms: TitledText[] = [
  { title: "Using this site", text: "You are welcome to browse the site and share links to it. Please do not copy its design or content, or use it in a way that harms the site or other visitors." },
  { title: "Work and names shown here", text: "Brand names, logos, packs and films belong to their owners. They appear here to show the design work we have done. If something should be changed or removed, tell us and we will look at it promptly." },
  { title: "Projects", text: "This site shows our work and services. The details of each project are agreed in writing before any work starts. Contact us to talk about yours." },
  { title: "Changes", text: "We update the site from time to time, and these terms may change with it." },
];
