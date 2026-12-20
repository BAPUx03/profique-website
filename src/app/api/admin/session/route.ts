import { z } from "zod";
import { answer, guarded, signIn, signOut } from "@/lib/admin-session";

const credentials = z.object({ email: z.email().max(200), password: z.string().min(1).max(200) });

export const POST = (request: Request) =>
  guarded(request, async () => {
    const parsed = credentials.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return answer({ error: "credentials" }, 401);
    const status = await signIn(parsed.data.email, parsed.data.password);
    return answer({ ok: status === 200 }, status);
  });

export const DELETE = (request: Request) =>
  guarded(request, async () => {
    await signOut();
    return answer({ ok: true });
  });
