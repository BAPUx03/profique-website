import { asServer, env } from "@/lib/supabase";

/*
 * Keeps the free Supabase project awake. Supabase pauses a project after about a week
 * without use, and then the contact form cannot save leads. Vercel Cron calls this once
 * a day (see vercel.json). It writes the time into the one row of `heartbeat`
 * (supabase/keep-alive.sql) and also reads one lead, so the database sees real work.
 */
export async function GET(request: Request) {
  // Vercel sends this header when CRON_SECRET is set. Without the secret anyone may call it; it only touches one row.
  const secret = env("CRON_SECRET");
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) return new Response("Not allowed", { status: 401 });
  if (!env("SUPABASE_URL") || !env("SUPABASE_SECRET_KEY")) return Response.json({ ok: false, reason: "Supabase is not set up" }, { status: 503 });

  const status = async (run: () => Promise<Response>) => {
    try {
      return (await run()).status;
    } catch {
      return 0;
    }
  };
  const [wrote, read] = await Promise.all([
    status(() =>
      asServer("heartbeat?on_conflict=id", {
        method: "POST",
        headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
        body: JSON.stringify({ id: 1, beat_at: new Date().toISOString() }),
      }),
    ),
    status(() => asServer("leads?select=id&limit=1")),
  ]);
  const ok = (wrote >= 200 && wrote < 300) || (read >= 200 && read < 300);
  return Response.json({ ok, wrote, read }, { status: ok ? 200 : 503 });
}
