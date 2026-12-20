import { site } from "@/content/site";
import type { Brief } from "@/lib/brief";

/** Each kind of work has its own colour, so the mail a client gets looks like their project. First match wins. */
const COLOURS: Record<Brief["types"][number], { main: string; ink: string; line: string }> = {
  Packaging: { main: "#ff7a32", ink: "#0b0b0b", line: "A pack has three seconds on the shelf. Let us make them count." },
  "Logo & identity": { main: "#d7ff00", ink: "#0b0b0b", line: "A good mark can be explained in one sentence. We will find yours." },
  "Posters & social": { main: "#ff4f8b", ink: "#0b0b0b", line: "One idea, one clear picture. That is how people stop scrolling." },
  "Films & reels": { main: "#8f6bff", ink: "#0b0b0b", line: "The first second decides. We will start there." },
  "Website or app": { main: "#4fb3ff", ink: "#0b0b0b", line: "A good page gets to the point. So will we." },
  "PR & marketing": { main: "#ffd400", ink: "#0b0b0b", line: "Good work deserves to be seen. We will help people see it." },
  "Not sure yet": { main: "#d7ff00", ink: "#0b0b0b", line: "Not knowing yet is a fine place to start. We will work it out together." },
};

const escape = (text: string) => text.replace(/[&<>"']/g, (sign) => `&#${sign.charCodeAt(0)};`);

/**
 * The first name for the greeting. Anyone can type any address into the form, so the mail to the client
 * repeats nothing that could carry a link or a message: only letters of the name and the options that were ticked.
 */
export function firstName(name: string): string {
  const first = name.normalize("NFC").trim().split(/\s+/)[0] ?? "";
  return /^[\p{L}\p{M}'’-]{2,24}$/u.test(first) ? first : "there";
}

function frame(main: string, body: string) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light only"></head>
<body style="margin:0;background:#efefec;font-family:Arial,Helvetica,sans-serif;color:#0b0b0b">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#efefec"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:24px;overflow:hidden">
<tr><td style="background:#0b0b0b;padding:26px 32px"><img src="${site.url}/brand/profique-wordmark-white.png" width="150" alt="PROFIQUE" style="display:block;border:0;color:#ffffff;font-size:24px;font-weight:bold"></td></tr>
<tr><td style="height:8px;background:${main};font-size:0;line-height:0">&nbsp;</td></tr>
${body}
<tr><td style="background:#0b0b0b;color:#ffffff;padding:26px 32px;font-size:14px;line-height:1.7"><b>PROFIQUE</b><br><a href="tel:${site.phone.replaceAll(" ", "")}" style="color:#ffffff">${site.phone}</a> &nbsp;·&nbsp; <a href="mailto:${site.email}" style="color:#ffffff">${site.email}</a><br><a href="${site.url}" style="color:#ffffff">${site.url.replace(/^https?:\/\//, "")}</a></td></tr>
</table></td></tr></table></body></html>`;
}

const button = (href: string, text: string, main: string, ink: string) =>
  `<a href="${escape(href)}" style="display:inline-block;background:${main};color:${ink};font-weight:bold;font-size:16px;text-decoration:none;padding:15px 26px;border-radius:999px">${text}</a>`;

const row = (label: string, html: string) =>
  `<tr><td style="padding:11px 0;border-top:1px solid #e2e2dd;color:#66665f;font-size:14px;width:110px;vertical-align:top">${label}</td><td style="padding:11px 0;border-top:1px solid #e2e2dd;font-size:16px;font-weight:bold">${html}</td></tr>`;

/** The thank-you mail. */
export function thankYouMail(brief: Brief) {
  const name = firstName(brief.name);
  const { main, ink, line } = COLOURS[brief.types[0]];
  const chat = `${site.whatsapp}?text=${encodeURIComponent(`Hi PROFIQUE! I just sent you a brief about ${brief.types.join(", ")}. Can we talk?`)}`;
  return {
    subject: name === "there" ? "Thank you. Your brief is with us." : `Thank you, ${name}. Your brief is with us.`,
    html: frame(
      main,
      `<tr><td style="background:${main};color:${ink};padding:28px 32px 36px"><h1 style="margin:0;font-size:38px;line-height:1.08;letter-spacing:-1px">${name === "there" ? "Thank you." : `Thank you, ${escape(name)}.`}</h1><p style="margin:14px 0 0;font-size:18px;line-height:1.5">${line}</p></td></tr>
<tr><td style="padding:32px"><p style="margin:0 0 22px;font-size:16px;line-height:1.65">We have your brief and a person from the studio will read it. We usually reply within 24 hours.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${row("You need", brief.types.map(escape).join("<br>"))}${row("Timeline", escape(brief.timeline))}</table>
<p style="margin:28px 0 18px;font-size:16px;line-height:1.65">Want to talk sooner? Your message is ready, just press send.</p>${button(chat, "Chat on WhatsApp", main, ink)}
<p style="margin:28px 0 0;font-size:13px;line-height:1.6;color:#66665f">You get this mail because this address was entered in the brief form on our website. If that was not you, you can ignore it.</p></td></tr>`,
    ),
    text: `${name === "there" ? "Thank you." : `Thank you, ${name}.`}\n\nWe have your brief and usually reply within 24 hours.\n\nYou need: ${brief.types.join(", ")}\nTimeline: ${brief.timeline}\n\nTalk sooner on WhatsApp: ${chat}\n\nPROFIQUE\n${site.phone}\n${site.email}`,
  };
}

/** The mail to the studio, with everything the client wrote. */
export function leadMail(brief: Brief, saved: boolean) {
  const { main, ink } = COLOURS[brief.types[0]];
  const digits = brief.phone.replace(/\D/g, "");
  const number = digits.length === 10 ? `91${digits}` : digits;
  const reply = `Hi ${brief.name.trim()}, this is PROFIQUE. Thank you for your brief.`;
  return {
    subject: `New lead: ${brief.name.replace(/\s+/g, " ").trim()}${brief.company ? `, ${brief.company.replace(/\s+/g, " ")}` : ""} (${brief.types.join(", ")})`,
    html: frame(
      main,
      `<tr><td style="padding:32px"><h1 style="margin:0 0 20px;font-size:30px;line-height:1.15">New lead: ${escape(brief.name)}</h1>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${row("Email", `<a href="mailto:${escape(brief.email)}" style="color:#0b0b0b">${escape(brief.email)}</a>`)}${brief.phone ? row("Phone", `<a href="tel:+${number}" style="color:#0b0b0b">${escape(brief.phone)}</a>`) : ""}${brief.company ? row("Company", escape(brief.company)) : ""}${row("Needs", brief.types.map(escape).join("<br>"))}${row("Timeline", escape(brief.timeline))}</table>
<p style="margin:22px 0;padding:20px;background:#f5f5f1;border-radius:16px;font-size:16px;line-height:1.65;white-space:pre-wrap">${escape(brief.message)}</p>
${number.length >= 11 ? button(`https://wa.me/${number}?text=${encodeURIComponent(reply)}`, "Reply on WhatsApp", main, ink) : ""}
<p style="margin:22px 0 0;font-size:13px;color:#66665f">Press Reply to answer by email.${saved ? " This lead is also saved in Supabase." : " This lead could not be saved in the database, so keep this mail."}</p></td></tr>`,
    ),
    text: `New lead\n\nName: ${brief.name}\nEmail: ${brief.email}\nPhone: ${brief.phone || "-"}\nCompany: ${brief.company || "-"}\nNeeds: ${brief.types.join(", ")}\nTimeline: ${brief.timeline}\n\n${brief.message}`,
  };
}
