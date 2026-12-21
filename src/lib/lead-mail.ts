import { site } from "@/content/site";
import type { Brief } from "@/lib/brief";
import { phoneDigits, whatsappReply } from "@/lib/reply";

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

const PAPER = "#efefec";
const MUTED = "#66665f";
const LINE = "#e2e2dd";

/** Mail programs know only old HTML: tables, inline styles and no web fonts. `preview` is the line shown beside the subject. */
function frame({ preview, hero, body }: { preview: string; hero: string; body: string }) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light only"></head>
<body style="margin:0;padding:0;background:${PAPER};font-family:Arial,Helvetica,sans-serif;color:#0b0b0b;-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;font-size:1px;line-height:1px;color:${PAPER}">${preview}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${PAPER}"><tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:28px;overflow:hidden">
<tr><td style="background:#0b0b0b;padding:24px 32px"><a href="${site.url}" style="color:#ffffff;text-decoration:none"><img src="${site.url}/brand/profique-lockup-mail.png" width="168" height="46" alt="PROFIQUE" style="display:block;border:0;color:#ffffff;font-size:24px;font-weight:bold"></a></td></tr>
${hero}
${body}
<tr><td style="background:#0b0b0b;color:#ffffff;padding:32px;font-size:15px;line-height:1.8"><span style="font-size:22px;font-weight:bold;letter-spacing:-0.5px">Make it unmistakable<span style="color:#d7ff00">.</span></span><br><a href="tel:${site.phone.replaceAll(" ", "")}" style="color:#ffffff;text-decoration:none">${site.phone}</a><br><a href="mailto:${site.email}" style="color:#ffffff;text-decoration:none">${site.email}</a><br><a href="${site.url}" style="color:#ffffff;text-decoration:none">${site.url.replace(/^https?:\/\//, "")}</a></td></tr>
</table></td></tr></table></body></html>`;
}

const hero = ({ main, ink }: { main: string; ink: string }, heading: string, line: string) =>
  `<tr><td style="background:${main};color:${ink};padding:44px 32px 46px"><h1 style="margin:0;font-size:44px;line-height:1.04;letter-spacing:-1.5px;word-break:break-word">${heading}</h1><p style="margin:16px 0 0;font-size:19px;line-height:1.5">${line}</p></td></tr>`;

const PILL = "display:inline-block;font-weight:bold;font-size:16px;line-height:20px;text-decoration:none;padding:14px 24px;border-radius:999px;margin:0 8px 10px 0";
const button = (href: string, text: string, { main, ink }: { main: string; ink: string }) =>
  `<a href="${escape(href)}" style="${PILL};background:${main};color:${ink};border:2px solid ${main}">${text}</a>`;
const quietButton = (href: string, text: string) => `<a href="${escape(href)}" style="${PILL};color:#0b0b0b;border:2px solid #0b0b0b">${text}</a>`;

const heading = (text: string) => `<h2 style="margin:0 0 14px;font-size:22px;line-height:1.2;letter-spacing:-0.5px">${text}</h2>`;

const row = (label: string, html: string) =>
  `<tr><td style="padding:13px 12px 13px 0;border-top:1px solid ${LINE};color:${MUTED};font-size:14px;line-height:22px;width:92px;vertical-align:top">${label}</td><td style="padding:13px 0;border-top:1px solid ${LINE};font-size:16px;line-height:22px;font-weight:bold;word-break:break-word">${html}</td></tr>`;

const table = (rows: string) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>`;

/** The thank-you mail: short, with the animated logo, and the studio's number to call. */
export function thankYouMail(brief: Brief) {
  const name = firstName(brief.name);
  const thanks = name === "there" ? "Thank you" : `Thank you, ${name}`;
  const call = `tel:${site.phone.replace(/[^\d+]/g, "")}`;
  const chat = `${site.whatsapp}?text=${encodeURIComponent(`Hi PROFIQUE! I just sent a brief about ${brief.types.join(", ")}.`)}`;
  const asked = [...brief.types, brief.timeline].map(escape).join(" &nbsp;·&nbsp; ");
  const pill = "display:inline-block;padding:14px 22px;border-radius:999px;font-size:15px;line-height:20px;font-weight:bold;text-decoration:none;margin:0 6px 10px 0";
  return {
    subject: `${thanks}. Your brief is with us.`,
    html: `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light only"></head>
<body style="margin:0;padding:0;background:${PAPER};font-family:Arial,Helvetica,sans-serif;color:#0b0b0b;-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;font-size:1px;line-height:1px;color:${PAPER}">We will reply within 24 hours. Or call us now.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${PAPER}"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:24px;overflow:hidden">
<tr><td align="center" style="background:#0b0b0b;padding:22px 24px 18px"><a href="${site.url}" style="text-decoration:none"><img src="${site.url}/brand/profique-mail-logo.gif" width="320" height="100" alt="PROFIQUE" style="display:block;width:320px;max-width:100%;height:auto;border:0;color:#ffffff;font-size:26px;font-weight:bold"></a></td></tr>
<tr><td style="padding:34px 30px 6px"><div style="width:44px;height:6px;border-radius:6px;background:#d7ff00;font-size:0;line-height:0">&nbsp;</div>
<h1 style="margin:18px 0 0;font-size:32px;line-height:1.1;letter-spacing:-1px;word-break:break-word">${escape(thanks)}.</h1>
<p style="margin:12px 0 0;font-size:17px;line-height:1.55">Your brief is with us. We will reply within 24 hours.</p>
<p style="margin:14px 0 0;font-size:14px;line-height:1.5;color:${MUTED}">${asked}</p></td></tr>
<tr><td style="padding:24px 30px 8px"><a href="${call}" style="${pill};background:#d7ff00;color:#0b0b0b;border:2px solid #d7ff00">Call ${escape(site.phone)}</a><a href="${escape(chat)}" style="${pill};color:#0b0b0b;border:2px solid #0b0b0b">WhatsApp us</a></td></tr>
<tr><td style="padding:8px 30px 28px;font-size:12px;line-height:1.5;color:${MUTED}">You get this because your address was entered in the form on our website. Not you? Just ignore it.</td></tr>
<tr><td style="background:#0b0b0b;color:#ffffff;padding:20px 30px;font-size:14px;line-height:1.6"><b>Make it unmistakable<span style="color:#d7ff00">.</span></b><br><a href="${site.url}" style="color:#ffffff;text-decoration:none">${site.url.replace(/^https?:\/\//, "")}</a> &nbsp;·&nbsp; <a href="mailto:${site.email}" style="color:#ffffff;text-decoration:none">${site.email}</a></td></tr>
</table></td></tr></table></body></html>`,
    text: `${thanks}.\n\nYour brief is with us. We will reply within 24 hours.\n${[...brief.types, brief.timeline].join(" · ")}\n\nCall us: ${site.phone}\nWhatsApp: ${chat}\n\nPROFIQUE, make it unmistakable.\n${site.url}`,
  };
}

/** When the lead came in, in India time, e.g. "21 Dec, 1:51 am". */
const received = () => new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }).format(new Date());

/** The mail to the studio, with everything the client wrote. The ways to answer come first. */
export function leadMail(brief: Brief, saved: boolean) {
  const colour = COLOURS[brief.types[0]];
  const chat = whatsappReply(brief.phone, brief.name);
  const name = brief.name.replace(/\s+/g, " ").trim();
  const company = brief.company.replace(/\s+/g, " ").trim();
  const panel = `${site.url}/admin`;
  return {
    // The time keeps each lead its own mail. Mail apps join mails with the same subject into one thread.
    subject: `New lead: ${name}${company ? `, ${company}` : ""} (${brief.types.join(", ")}) · ${received()}`,
    html: frame({
      preview: `${escape(brief.types.join(", "))}. ${escape(brief.timeline)}.`,
      hero: hero(colour, escape(name), `${company ? `${escape(company)}<br>` : ""}New lead from the website`),
      body: `<tr><td style="padding:32px 32px 12px">${chat ? button(chat, "Reply on WhatsApp", colour) : ""}${quietButton(`mailto:${brief.email}?subject=${encodeURIComponent("Your brief for PROFIQUE")}`, "Reply by email")}${saved ? quietButton(panel, "Open the admin panel") : ""}</td></tr>
<tr><td style="padding:12px 32px 8px">${heading("The message")}<p style="margin:0;padding:22px;background:#f5f5f1;border-radius:18px;font-size:17px;line-height:1.6;white-space:pre-wrap;word-break:break-word">${escape(brief.message)}</p></td></tr>
<tr><td style="padding:26px 32px 34px">${table(
        row("Needs", brief.types.map(escape).join("<br>")) +
          row("Timeline", escape(brief.timeline)) +
          row("Email", `<a href="mailto:${escape(brief.email)}" style="color:#0b0b0b">${escape(brief.email)}</a>`) +
          (brief.phone ? row("Phone", `<a href="tel:+${phoneDigits(brief.phone)}" style="color:#0b0b0b">${escape(brief.phone)}</a>`) : ""),
      )}${saved ? "" : `<p style="margin:18px 0 0;padding:16px 18px;background:#ffe3df;border-radius:14px;font-size:15px;line-height:1.5"><b>Keep this mail.</b> This lead could not be saved in the database.</p>`}</td></tr>`,
    }),
    text: `New lead\n\nName: ${brief.name}\nEmail: ${brief.email}\nPhone: ${brief.phone || "-"}\nCompany: ${brief.company || "-"}\nNeeds: ${brief.types.join(", ")}\nTimeline: ${brief.timeline}\n\n${brief.message}\n\n${saved ? `Admin panel: ${panel}` : "This lead could not be saved in the database, so keep this mail."}`,
  };
}
