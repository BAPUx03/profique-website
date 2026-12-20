import { cookies } from "next/headers";
import { asServer, auth, env, sameOrigin } from "@/lib/supabase";

/*
 * Who is signed in to the admin panel. The tokens live in cookies that scripts cannot read
 * and that are only sent to the panel's own addresses.
 */

const ACCESS = "pf-admin";
const REFRESH = "pf-admin-refresh";
const PATH = "/api/admin";
const REMEMBER_S = 60 * 60 * 24 * 30;

interface Grant {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  user: { id: string };
}

export const answer = (body: object, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

const ready = () => Boolean(env("SUPABASE_URL") && env("SUPABASE_PUBLISHABLE_KEY") && env("SUPABASE_SECRET_KEY"));

async function remember(grant: Grant) {
  const jar = await cookies();
  const options = { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: PATH } as const;
  // Gone a minute before the token ends, so an old one is never used.
  jar.set(ACCESS, grant.access_token, { ...options, maxAge: Math.max(grant.expires_in - 60, 1) });
  jar.set(REFRESH, grant.refresh_token, { ...options, maxAge: REMEMBER_S });
}

async function forget() {
  const jar = await cookies();
  jar.delete({ name: ACCESS, path: PATH });
  jar.delete({ name: REFRESH, path: PATH });
}

async function token(): Promise<string | null> {
  const jar = await cookies();
  const access = jar.get(ACCESS)?.value;
  if (access) return access;
  const refresh = jar.get(REFRESH)?.value;
  if (!refresh) return null;
  const response = await auth("token?grant_type=refresh_token", { method: "POST", body: JSON.stringify({ refresh_token: refresh }) });
  if (response.status >= 500) throw new Error(`sign-in service answered ${response.status}`);
  if (!response.ok) return null;
  const grant = (await response.json()) as Grant;
  await remember(grant);
  return grant.access_token;
}

/** 200, 401 for a wrong password, 403 for an account that is no admin, 429 after too many tries. */
export async function signIn(email: string, password: string): Promise<number> {
  const response = await auth("token?grant_type=password", { method: "POST", body: JSON.stringify({ email, password }) });
  if (response.status === 429) return 429;
  if (response.status >= 500) throw new Error(`sign-in service answered ${response.status}`);
  if (!response.ok) return 401;
  const grant = (await response.json()) as Grant;
  const admin = await asServer(`admins?select=user_id&user_id=eq.${encodeURIComponent(grant.user.id)}`);
  if (!admin.ok) throw new Error(`admins answered ${admin.status}`);
  if (((await admin.json()) as unknown[]).length === 0) return 403;
  await remember(grant);
  return 200;
}

export async function signOut() {
  const access = (await cookies()).get(ACCESS)?.value;
  await forget();
  if (access) await auth("logout?scope=local", { method: "POST" }, access).catch(() => null);
}

/** Runs the panel's request behind the checks they all need. */
export async function guarded(request: Request, run: () => Promise<Response>): Promise<Response> {
  if (!ready()) return answer({ error: "setup" }, 503);
  if (!sameOrigin(request)) return answer({ error: "origin" }, 403);
  try {
    return await run();
  } catch (error) {
    console.error("admin:", error instanceof Error ? error.message : "unknown error");
    return answer({ error: "service" }, 502);
  }
}

/** The same, for someone who is signed in. */
export const asAdmin = (request: Request, run: (access: string) => Promise<Response>) =>
  guarded(request, async () => {
    const access = await token();
    return access ? run(access) : answer({ error: "signed-out" }, 401);
  });

/** Passes on what the database refused: an ended session as 401, anything else as an error. */
export async function refused(response: Response): Promise<Response> {
  if (response.status === 401) {
    await forget();
    return answer({ error: "signed-out" }, 401);
  }
  throw new Error(`leads answered ${response.status}: ${(await response.text()).slice(0, 300)}`);
}
