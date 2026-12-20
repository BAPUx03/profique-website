import { leadSchema, type Brief } from "@/lib/brief";
import { firstName, leadMail, thankYouMail } from "@/lib/lead-mail";
import { asServer, env, sameOrigin, TIMEOUT_MS } from "@/lib/supabase";

/*
 * Receives the brief form: saves the lead in Supabase, mails the studio and thanks the client through Brevo.
 * All keys stay on the server. Without them it answers 503 and the form offers WhatsApp and email instead.
 */

/** Mails leave from here. Its domain must be authenticated in Brevo, or they end up as spam. */
const SENDER = { name: "TEAM PROFIQUE", email: "connect@profique.in" };
/** Gets every lead, and the replies to the thank-you mail. */
const INBOX = { name: "TEAM PROFIQUE", email: "connect@pikorua.in" };

/** Thank-you mails per hour: to one address, and altogether. Keeps strangers from using the form to send mail. */
const PER_ADDRESS = 5;
const PER_HOUR = 40;

async function saveLead(brief: Brief): Promise<boolean> {
  if (!env("SUPABASE_URL") || !env("SUPABASE_SECRET_KEY")) return false;
  const { types, phone, company, ...rest } = brief;
  const response = await asServer("leads", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ ...rest, needs: types, phone: phone || null, company: company || null }) });
  if (!response.ok) console.error("lead: Supabase answered", response.status, (await response.text()).slice(0, 300));
  return response.ok;
}

/** True while the form is used at a normal rate. Without a database there is nothing to count, so no thank-you goes out. */
async function mayThank(email: string): Promise<boolean> {
  const since = new Date(Date.now() - 3600_000).toISOString();
  const response = await asServer(`leads?select=email&created_at=gte.${since}&limit=${PER_HOUR + 1}`);
  if (!response.ok) return false;
  const recent = (await response.json()) as { email: string }[];
  return recent.length <= PER_HOUR && recent.filter((lead) => lead.email.toLowerCase() === email.toLowerCase()).length <= PER_ADDRESS;
}

/** The status Brevo answers with, or 0 when nothing was sent. */
async function sendMail(to: { email: string; name?: string }[], mail: { subject: string; html: string; text: string }, replyTo: { email: string; name?: string }): Promise<number> {
  const key = env("BREVO_API_KEY");
  if (!key) return 0;
  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    cache: "no-store",
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: { "api-key": key, "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ sender: SENDER, to, replyTo, subject: mail.subject, htmlContent: mail.html, textContent: mail.text }),
  });
  if (!response.ok) console.error("lead: Brevo answered", response.status, (await response.text()).slice(0, 300));
  return response.status;
}

/** A service that is down must not lose the lead, so a failure only counts as "no". */
const attempt = <T,>(task: Promise<T>) =>
  task.catch((error: unknown) => {
    console.error("lead:", error instanceof Error ? error.message : "unknown error");
    return 0;
  });

export async function POST(request: Request) {
  if (!sameOrigin(request)) return Response.json({ ok: false }, { status: 403 });

  const parsed = leadSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ ok: false }, { status: 400 });
  const { extra, ...brief } = parsed.data;
  // People cannot see this field. A program that fills it in is told that all went well.
  if (extra) return Response.json({ ok: true });

  const saved = Boolean(await attempt(saveLead(brief)));
  const name = firstName(brief.name);
  const client = { email: brief.email, name: name === "there" ? undefined : name };
  const thank = async () => (saved && (await mayThank(brief.email)) ? sendMail([client], thankYouMail(brief), INBOX) : 0);
  const [leadMailed, thanked] = await Promise.all([attempt(sendMail([INBOX], leadMail(brief, saved), { email: brief.email, name: brief.name })), attempt(thank())]);
  const told = leadMailed >= 200 && leadMailed < 300;
  // The numbers show which part failed without access to the server's log.
  return Response.json({ ok: saved || told, saved, leadMailed, thanked }, { status: saved || told ? 200 : 503 });
}
