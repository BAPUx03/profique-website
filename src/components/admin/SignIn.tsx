"use client";

import { useState } from "react";
import { PfIcon } from "@/components/brand/PfIcon";
import { Button } from "@/components/ui/Button";
import { FIELD } from "@/components/admin/status";

const PROBLEMS: Record<number, string> = {
  401: "Email or password is wrong.",
  403: "This account cannot open the panel.",
  429: "Too many tries. Wait a minute, then try again.",
  503: "The panel is not connected to Supabase yet. Add its keys to the website's settings first.",
};

export function SignIn({ onSignedIn }: { onSignedIn: () => void }) {
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");

  return (
    <main id="content" className="flex min-h-svh items-center justify-center px-5 py-12">
      <form
        className="w-full max-w-[420px] rounded-[28px] border border-border bg-surface p-7 sm:p-10"
        onSubmit={async (event) => {
          event.preventDefault();
          const fields = new FormData(event.currentTarget);
          setBusy(true);
          setProblem("");
          const status = await fetch("/api/admin/session", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: String(fields.get("email")).trim(), password: fields.get("password") }),
          }).then(
            (response) => response.status,
            () => 0,
          );
          setBusy(false);
          if (status === 200) onSignedIn();
          else setProblem(PROBLEMS[status] ?? "That did not work. Check your connection and try again.");
        }}
      >
        <span className="pf-lockup block w-20">
          <PfIcon ring="#ffffff" weight={40} className="block w-full" />
        </span>
        <h1 className="mt-8 text-[40px] leading-none">
          Studio desk<span aria-hidden="true" className="pf-dot" />
        </h1>
        <p className="mt-3 text-brand-white/80">Sign in to see who wrote to us.</p>
        <label htmlFor="admin-email" className="mt-8 block font-semibold">
          Email
        </label>
        <input id="admin-email" name="email" type="email" autoComplete="username" required className={`${FIELD} mt-2 !bg-brand-black`} />
        <label htmlFor="admin-password" className="mt-5 block font-semibold">
          Password
        </label>
        <input id="admin-password" name="password" type="password" autoComplete="current-password" required className={`${FIELD} mt-2 !bg-brand-black`} />
        <p role="alert" className="mt-4 min-h-6 text-[15px] text-[var(--error)]">
          {problem}
        </p>
        <Button type="submit" disabled={busy} busy={busy} className="mt-3 w-full">
          {busy ? "Signing in…" : "Sign in"}
        </Button>
      </form>
    </main>
  );
}
