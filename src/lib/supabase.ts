/* Server only. Small wrappers around the web addresses of Supabase, so the site needs no extra library. */

/** Longest anyone waits for a service. */
export const TIMEOUT_MS = 8000;

export const env = (name: string) => process.env[name]?.trim() || undefined;

function call(path: string, key: string, init: RequestInit, token?: string) {
  return fetch(`${env("SUPABASE_URL")?.replace(/\/+$/, "")}${path}`, {
    ...init,
    cache: "no-store",
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: { apikey: key, ...(token ? { Authorization: `Bearer ${token}` } : {}), "Content-Type": "application/json", ...init.headers },
  });
}

/** Tables with the secret key, past all access rules. Only for work the site does itself. */
export function asServer(path: string, init: RequestInit = {}) {
  const key = env("SUPABASE_SECRET_KEY") as string;
  // Older keys are tokens and go into both headers. The newer "sb_secret_" keys only go into the first.
  return call(`/rest/v1/${path}`, key, init, key.startsWith("eyJ") ? key : undefined);
}

/** Tables as a signed-in person. The database decides what they may do. */
export const asUser = (token: string, path: string, init: RequestInit = {}) => call(`/rest/v1/${path}`, env("SUPABASE_PUBLISHABLE_KEY") as string, init, token);

/** Sign-in service. */
export const auth = (path: string, init: RequestInit = {}, token?: string) => call(`/auth/v1/${path}`, env("SUPABASE_PUBLISHABLE_KEY") as string, init, token);

/** False when another website sent the request. */
export function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  return !origin || (URL.canParse(origin) && new URL(origin).host === request.headers.get("host"));
}
