import { site } from "@/content/site";
import { leadSchema, type Brief } from "@/lib/brief";
import { firstName, leadMail, thankYouMail } from "@/lib/lead-mail";

/*
 * Receives the brief form: saves the lead in Supabase, mails the studio and thanks the client through Brevo.
 * All keys stay on the server. Without them it answers 503 and the form offers WhatsApp and email instead.
 */

/** Longest a client may wait for one of the services. */
const TIMEOUT_MS = 8000;
/** Thank-you mails per hour: to one address, and altogether. Keeps strangers from using the form to send mail. */
const PER_ADDRESS = 2;
const PER_HOUR = 40;

const env = (name: string) => process.env[name]?.trim() || undefined;

function supabase(path: string, init: RequestInit = {}) {
  const key = env("SUPABASE_SECRET_KEY") as string;
  return fetch(`${env("SUPABASE_URL")?.replace(/\/+$/, "")}/rest/v1/${path}`, {
    ...init,
    cache: "no-store",
    signal: AbortSignal.timeout(TIMEOUT_MS),
    // Older keys are tokens and go into both headers. The newer "sb_secret_" keys only go into the first.
    headers: { apikey: key, ...(key.startsWith("eyJ") ? { Authorization: `Bearer ${key}` } : {}), "Content-Type": "application/json", ...init.headers },
  });
}

async function saveLead(brief: Brief): Promise<boolean> {
  if (!env("SUPABASE_URL") || !env("SUPABASE_SECRET_KEY")) return false;
  const { types, phone, company, ...rest } = brief;
  const response = await supabase("leads", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ ...rest, needs: types, phone: phone || null, company: company || null }) });
  if (!response.ok) console.error("lead: Supabase answered", response.status, (await response.text()).slice(0, 300));
  return response.ok;
}

/** True while the form is used at a normal rate. Without a database there is nothing to count, so no thank-you goes out. */
async function mayThank(email: string): Promise<boolean> {
  const since = new Date(Date.now() - 3600_000).toISOString();
  const response = await supabase(`leads?select=email&created_at=gte.${since}&limit=${PER_HOUR + 1}`);
  if (!response.ok) return false;
  const recent = (await response.json()) as { email: string }[];
  return recent.length <= PER_HOUR && recent.filter((lead) => lead.email.toLowerCase() === email.toLowerCase()).length <= PER_ADDRESS;
}

async function sendMail(to: { email: string; name?: string }[], mail: { subject: string; html: string; text: string }, replyTo: { email: string; name?: string }): Promise<boolean> {
  const key = env("BREVO_API_KEY");
  if (!key || to.length === 0) return false;
  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    cache: "no-store",
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: { "api-key": key, "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ sender: { name: site.name, email: env("MAIL_FROM") ?? site.email }, to, replyTo, subject: mail.subject, htmlContent: mail.html, textContent: mail.text }),
  });
  if (!response.ok) console.error("lead: Brevo answered", response.status, (await response.text()).slice(0, 300));
  return response.ok;
}

/** A service that is down must not lose the lead, so a failure only counts as "no". */
const attempt = (task: Promise<boolean>) =>
  task.catch((error: unknown) => {
    console.error("lead:", error instanceof Error ? error.message : "unknown error");
    return false;
  });

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && (!URL.canParse(origin) || new URL(origin).host !== request.headers.get("host"))) return Response.json({ ok: false }, { status: 403 });

  const parsed = leadSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ ok: false }, { status: 400 });
  const { extra, ...brief } = parsed.data;
  // People cannot see this field. A program that fills it in is told that all went well.
  if (extra) return Response.json({ ok: true });

  const saved = await attempt(saveLead(brief));
  const studio = (env("LEAD_EMAILS") ?? site.email).split(",").map((email) => ({ email: email.trim() })).filter(({ email }) => email);
  const [told] = await Promise.all([
    attempt(sendMail(studio, leadMail(brief, saved), { email: brief.email, name: brief.name })),
    saved ? attempt(mayThank(brief.email).then((may) => may && sendMail([{ email: brief.email, name: firstName(brief.name) === "there" ? undefined : firstName(brief.name) }], thankYouMail(brief), { email: site.email, name: site.name }))) : false,
  ]);
  return saved || told ? Response.json({ ok: true }) : Response.json({ ok: false }, { status: 503 });
}
