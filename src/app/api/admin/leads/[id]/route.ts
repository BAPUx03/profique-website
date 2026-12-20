import { z } from "zod";
import { answer, asAdmin, refused } from "@/lib/admin-session";
import { NOTE_LIMIT, statuses, type Lead } from "@/lib/leads";
import { asUser } from "@/lib/supabase";

const change = z.object({ status: z.enum(statuses).optional(), note: z.string().max(NOTE_LIMIT).optional() }).refine((value) => value.status !== undefined || value.note !== undefined);

type Context = { params: Promise<{ id: string }> };

/** Changes or deletes one lead and returns it. */
async function edit(access: string, { params }: Context, init: RequestInit): Promise<Response> {
  const id = z.uuid().safeParse((await params).id);
  if (!id.success) return answer({ error: "unknown" }, 404);
  const response = await asUser(access, `leads?id=eq.${id.data}`, { ...init, headers: { Prefer: "return=representation" } });
  if (!response.ok) return refused(response);
  const [lead] = (await response.json()) as Lead[];
  return lead ? answer({ lead }) : answer({ error: "unknown" }, 404);
}

export const PATCH = (request: Request, context: Context) =>
  asAdmin(request, async (access) => {
    const parsed = change.safeParse(await request.json().catch(() => null));
    return parsed.success ? edit(access, context, { method: "PATCH", body: JSON.stringify(parsed.data) }) : answer({ error: "change" }, 400);
  });

export const DELETE = (request: Request, context: Context) => asAdmin(request, (access) => edit(access, context, { method: "DELETE" }));
