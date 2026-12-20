"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { LeadDetail } from "@/components/admin/LeadDetail";
import { SignIn } from "@/components/admin/SignIn";
import { FIELD, STATUS, when } from "@/components/admin/status";
import { BrandLockup } from "@/components/brand/BrandLockup";
import { PfIcon } from "@/components/brand/PfIcon";
import { Button } from "@/components/ui/Button";
import { statuses, type Lead, type LeadPage, type Status } from "@/lib/leads";

/** Coming back to the tab looks for new leads, but not more often than this. */
const FRESH_MS = 30_000;

type Filter = Status | "all";

/** Leads from the website: who wrote, what they need and where the conversation stands. */
export function AdminPanel() {
  const [view, setView] = useState<"opening" | "signed-out" | "open">("opening");
  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState("");
  const [data, setData] = useState<LeadPage>({ leads: [], more: false, counts: { new: 0, contacted: 0, won: 0, lost: 0 } });
  const [page, setPage] = useState(0);
  const [openId, setOpenId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [problem, setProblem] = useState("");
  /** Only the newest question may fill the list. */
  const question = useRef(0);
  const loadedAt = useRef(0);
  const rowRef = useRef<HTMLButtonElement>(null);

  const load = useCallback(
    async (next: number) => {
      const turn = ++question.current;
      const params = new URLSearchParams({ page: String(next), q: search.trim(), ...(filter === "all" ? {} : { status: filter }) });
      setLoading(true);
      const response = await fetch(`/api/admin/leads?${params}`).catch(() => null);
      const body = response?.ok ? ((await response.json().catch(() => null)) as LeadPage | null) : null;
      if (turn !== question.current) return;
      setLoading(false);
      if (response?.status === 401 || response?.status === 503) return setView("signed-out");
      setView("open");
      if (!body) return setProblem("The leads could not be loaded. Try again in a moment.");
      loadedAt.current = Date.now();
      setProblem("");
      setPage(next);
      setData((before) => {
        const known = new Set(next ? before.leads.map((lead) => lead.id) : []);
        return next ? { ...body, leads: [...before.leads, ...body.leads.filter((lead) => !known.has(lead.id))] } : body;
      });
    },
    [filter, search],
  );

  useEffect(() => {
    const wait = setTimeout(() => void load(0), search ? 300 : 0);
    return () => clearTimeout(wait);
  }, [load, search]);

  useEffect(() => {
    const onReturn = () => {
      if (document.visibilityState === "visible" && view === "open" && page === 0 && Date.now() - loadedAt.current > FRESH_MS) void load(0);
    };
    document.addEventListener("visibilitychange", onReturn);
    return () => document.removeEventListener("visibilitychange", onReturn);
  }, [load, page, view]);

  const open = data.leads.find((lead) => lead.id === openId);

  // On a phone the lead covers the list, so the list must not scroll behind it.
  useEffect(() => {
    if (!open || !window.matchMedia("(max-width: 1023px)").matches) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => {
    const row = rowRef.current;
    setOpenId(null);
    requestAnimationFrame(() => row?.focus({ preventScroll: true }));
  };

  const send = async (lead: Lead, init: RequestInit): Promise<Lead | null> => {
    const response = await fetch(`/api/admin/leads/${lead.id}`, { headers: { "Content-Type": "application/json" }, ...init }).catch(() => null);
    if (response?.status === 401) setView("signed-out");
    else if (!response?.ok) setProblem("That change was not saved. Try again.");
    else {
      setProblem("");
      return ((await response.json()) as { lead: Lead }).lead;
    }
    return null;
  };

  const change = async (lead: Lead, changes: Partial<Pick<Lead, "status" | "note">>) => {
    const saved = await send(lead, { method: "PATCH", body: JSON.stringify(changes) });
    if (!saved) return false;
    setData((before) => {
      const counts = { ...before.counts };
      const old = before.leads.find((item) => item.id === saved.id);
      if (old && old.status !== saved.status) {
        counts[old.status]--;
        counts[saved.status]++;
      }
      return { ...before, counts, leads: before.leads.map((item) => (item.id === saved.id ? saved : item)) };
    });
    return true;
  };

  const remove = async (lead: Lead) => {
    const gone = await send(lead, { method: "DELETE" });
    if (!gone) return false;
    setOpenId(null);
    setData((before) => ({ ...before, counts: { ...before.counts, [gone.status]: before.counts[gone.status] - 1 }, leads: before.leads.filter((item) => item.id !== gone.id) }));
    return true;
  };

  if (view === "opening")
    return (
      <main id="content" aria-busy="true" className="flex min-h-svh items-center justify-center">
        <span className="sr-only">Opening the panel</span>
        <span className="pf-lockup block w-20">
          <PfIcon ring="#ffffff" weight={40} className="block w-full" />
        </span>
      </main>
    );
  if (view === "signed-out") return <SignIn onSignedIn={() => void load(0)} />;

  const { counts } = data;
  const total = statuses.reduce((sum, status) => sum + counts[status], 0);
  const tiles: { key: Filter; label: string; count: number; colour: string }[] = [
    { key: "all", label: "All", count: total, colour: "#ffffff" },
    ...statuses.map((status) => ({ key: status, label: STATUS[status].label, count: counts[status], colour: STATUS[status].colour })),
  ];
  const narrowed = filter !== "all" || search.trim() !== "";

  return (
    <div className="mx-auto min-h-svh w-full max-w-[1440px] px-[clamp(20px,4vw,56px)] pb-16">
      <header className="flex min-h-20 items-center justify-between gap-4">
        <Link href="/" prefetch={false} className="group inline-flex py-1" aria-label="Profique, open the website">
          <BrandLockup />
        </Link>
        <Button
          variant="secondary"
          size="sm"
          onClick={async () => {
            await fetch("/api/admin/session", { method: "DELETE" }).catch(() => null);
            setOpenId(null);
            setData({ leads: [], more: false, counts: { new: 0, contacted: 0, won: 0, lost: 0 } });
            setView("signed-out");
          }}
        >
          Sign out
        </Button>
      </header>

      <main id="content">
        <div className="mt-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 md:mt-10">
          <div>
            <h1 className="text-[clamp(48px,7vw,88px)] leading-none">
              Leads
              <span aria-hidden="true" className="pf-dot" />
            </h1>
            <p aria-live="polite" className="mt-4 text-brand-white/80 md:text-lg">
              {counts.new === 0 ? "No one is waiting for a first reply." : counts.new === 1 ? "One new lead is waiting for a reply." : `${counts.new} new leads are waiting for a reply.`}
            </p>
          </div>
          <Button variant="secondary" size="sm" arrow="down" href="/api/admin/export" download>
            Download as spreadsheet
          </Button>
        </div>

        <div role="group" aria-label="Show leads by status" className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-5 md:mt-10">
          {tiles.map(({ key, label, count, colour }) => (
            <button
              key={key}
              type="button"
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
              style={{ "--dot": colour } as CSSProperties}
              className={`pf-tile cursor-pointer rounded-[20px] border p-4 text-left transition-colors duration-normal first:max-sm:col-span-2 md:p-5 ${filter === key ? "border-(--dot) text-brand-black" : "border-border hover:border-brand-white"}`}
            >
              <span className="flex items-center gap-2.5 font-semibold">
                <span aria-hidden="true" className="pf-tile-dot" />
                {label}
              </span>
              <span className="mt-3 block font-heading text-[clamp(32px,4vw,52px)] font-bold leading-none tracking-[-0.03em]">{count}</span>
            </button>
          ))}
        </div>

        <p role="alert" className={problem ? "mt-6 text-[var(--error)]" : "sr-only"}>
          {problem}
        </p>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
          <section aria-label="List of leads" aria-busy={loading}>
            <label htmlFor="lead-search" className="sr-only">
              Search by name, company, email or phone
            </label>
            <input id="lead-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name, company, email, phone" className={FIELD} />

            {data.leads.length ? (
              <ul className={`mt-4 transition-opacity duration-normal ${loading ? "opacity-60" : ""}`}>
                {data.leads.map((lead) => {
                  const current = lead.id === openId;
                  return (
                    <li key={lead.id} className="border-b border-border">
                      <button
                        ref={current ? rowRef : undefined}
                        type="button"
                        aria-current={current || undefined}
                        onClick={() => setOpenId(lead.id)}
                        className={`grid w-full cursor-pointer grid-cols-[10px_minmax(0,1fr)_auto] items-baseline gap-x-4 rounded-[14px] px-3 py-4 text-left transition-colors duration-normal ${current ? "bg-surface" : "hover:bg-surface"}`}
                      >
                        <span className={`size-2.5 rounded-full transition-[scale] duration-normal ease-brand ${current ? "scale-150" : ""}`} style={{ background: STATUS[lead.status].colour }} />
                        <span className="min-w-0">
                          <span className="block truncate font-heading text-xl font-bold tracking-[-0.02em]">{lead.name}</span>
                          <span className="mt-1 block truncate text-[15px] text-brand-white/80">{lead.company ? `${lead.company}, ${lead.needs.join(", ")}` : lead.needs.join(", ")}</span>
                          <span className="sr-only">, {STATUS[lead.status].label}</span>
                        </span>
                        <span className="whitespace-nowrap text-[14px] text-muted">{when(lead.created_at)}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="mt-10 max-w-[34ch] text-brand-white/80">
                {loading ? "Looking…" : narrowed ? "No lead matches. Try another status or a shorter search." : "No leads yet. The next brief sent from the website appears here."}
              </p>
            )}
            {data.more ? (
              <Button variant="secondary" arrow="down" disabled={loading} busy={loading} onClick={() => void load(page + 1)} className="mt-6">
                Show older leads
              </Button>
            ) : null}
          </section>

          <section
            aria-label="Lead"
            className={
              open
                ? "overflow-y-auto overscroll-contain bg-surface p-5 max-lg:fixed max-lg:inset-0 max-lg:z-50 sm:p-8 lg:sticky lg:top-6 lg:max-h-[calc(100svh-48px)] lg:rounded-[28px] lg:p-10"
                : "hidden min-h-[420px] place-content-center justify-items-center rounded-[28px] border border-dashed border-charcoal p-10 text-center lg:grid"
            }
          >
            {open ? (
              <LeadDetail key={open.id} lead={open} onChange={(changes) => change(open, changes)} onDelete={() => remove(open)} onClose={close} />
            ) : (
              <>
                <PfIcon ring="#ffffff" weight={36} className="block w-24" />
                <p className="mt-6 max-w-[26ch] text-brand-white/80">Choose a lead to read the brief and reply.</p>
              </>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
