import { answer, asAdmin, refused } from "@/lib/admin-session";
import { statuses, type Lead, type LeadPage, type Status } from "@/lib/leads";
import { asUser } from "@/lib/supabase";

const PER_PAGE = 30;
const SEARCHED = ["name", "email", "company", "phone"];

/** One page of leads, newest first, with the number of leads in each status. */
export const GET = (request: Request) =>
  asAdmin(request, async (access) => {
    const params = new URL(request.url).searchParams;
    const status = statuses.find((known) => known === params.get("status"));
    const page = Math.max(0, Math.min(1000, Math.trunc(Number(params.get("page"))) || 0));
    // Only signs that names, addresses and numbers have, so the text cannot change the question to the database.
    const text = (params.get("q") ?? "").slice(0, 80).replace(/[^\p{L}\p{M}\p{N}\s@._+'-]/gu, " ").trim();

    const query = new URLSearchParams({ select: "*", order: "created_at.desc,id.desc", limit: String(PER_PAGE + 1), offset: String(page * PER_PAGE) });
    if (status) query.set("status", `eq.${status}`);
    if (text) query.set("or", `(${SEARCHED.map((column) => `${column}.ilike."*${text}*"`).join(",")})`);

    const [list, ...totals] = await Promise.all([
      asUser(access, `leads?${query}`),
      ...statuses.map((known) => asUser(access, `leads?select=id&status=eq.${known}`, { method: "HEAD", headers: { Prefer: "count=exact" } })),
    ]);
    if (!list.ok) return refused(list);
    const leads = (await list.json()) as Lead[];
    const counts = Object.fromEntries(statuses.map((known, index) => [known, Number(totals[index].headers.get("content-range")?.split("/")[1]) || 0])) as Record<Status, number>;
    return answer({ leads: leads.slice(0, PER_PAGE), more: leads.length > PER_PAGE, counts } satisfies LeadPage);
  });
