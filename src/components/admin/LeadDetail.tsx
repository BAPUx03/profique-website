"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Button } from "@/components/ui/Button";
import { FIELD, fullDate, STATUS } from "@/components/admin/status";
import { NOTE_LIMIT, statuses, type Lead } from "@/lib/leads";
import { phoneDigits, whatsappReply } from "@/lib/reply";

interface LeadDetailProps {
  lead: Lead;
  /** Saves a change. False if it did not work. */
  onChange: (change: Partial<Pick<Lead, "status" | "note">>) => Promise<boolean>;
  onDelete: () => Promise<boolean>;
  onClose: () => void;
}

/** One lead with everything the client wrote. Mounted anew for each lead, so the note always starts from the saved one. */
export function LeadDetail({ lead, onChange, onDelete, onClose }: LeadDetailProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [note, setNote] = useState(lead.note);
  const [saving, setSaving] = useState(false);
  const [asking, setAsking] = useState(false);
  const chat = whatsappReply(lead.phone, lead.name);
  const changed = note !== lead.note;

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  const facts = [
    ["Needs", lead.needs.join(", ")],
    ["Timeline", lead.timeline],
    ["Email", <a key="mail" href={`mailto:${lead.email}`}>{lead.email}</a>],
    ["Phone", lead.phone ? <a key="phone" href={`tel:+${phoneDigits(lead.phone)}`}>{lead.phone}</a> : "Not given"],
  ] as const;

  return (
    <article className="transition-[opacity,translate] duration-500 ease-brand starting:translate-y-4 starting:opacity-0">
      <Button variant="secondary" size="sm" arrow="left" onClick={onClose} className="mb-6 lg:hidden">
        All leads
      </Button>
      <p className="text-[15px] text-muted">{fullDate(lead.created_at)}</p>
      <h2 ref={headingRef} tabIndex={-1} className="mt-2 break-words text-[clamp(30px,3.4vw,44px)] leading-[1.05] outline-none">
        {lead.name}
      </h2>
      {lead.company ? <p className="mt-2 break-words text-lg text-brand-white/80">{lead.company}</p> : null}

      <div className="mt-6 flex flex-wrap gap-3">
        {chat ? (
          <Button href={chat} target="_blank">
            WhatsApp
          </Button>
        ) : null}
        <Button variant={chat ? "secondary" : "primary"} href={`mailto:${lead.email}?subject=${encodeURIComponent("Your brief for PROFIQUE")}`}>
          Email
        </Button>
      </div>

      <div role="radiogroup" aria-label="Status" className="mt-8 flex flex-wrap gap-2">
        {statuses.map((status) => {
          const chosen = lead.status === status;
          return (
            <button
              key={status}
              type="button"
              role="radio"
              aria-checked={chosen}
              onClick={() => (chosen ? undefined : void onChange({ status }))}
              style={{ "--dot": STATUS[status].colour } as CSSProperties}
              className={`pf-tile inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-pill border px-4 font-semibold transition-colors duration-normal ${chosen ? "border-(--dot) text-brand-black" : "border-charcoal hover:border-brand-white"}`}
            >
              <span aria-hidden="true" className="pf-tile-dot" />
              {STATUS[status].label}
            </button>
          );
        })}
      </div>

      <dl className="mt-8 grid gap-x-8 gap-y-5 border-t border-border pt-7 sm:grid-cols-2">
        {facts.map(([label, value]) => (
          <div key={label} className="min-w-0">
            <dt className="text-[15px] text-muted">{label}</dt>
            <dd className="m-0 mt-1 break-words font-semibold">{value}</dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-8 text-[15px] font-normal text-muted">Message</h3>
      <p className="mt-2 whitespace-pre-wrap break-words text-lg leading-relaxed">{lead.message}</p>

      <label htmlFor="lead-note" className="mt-8 block border-t border-border pt-7 text-[15px] text-muted">
        Your note. The client never sees it.
      </label>
      <textarea id="lead-note" rows={4} maxLength={NOTE_LIMIT} value={note} onChange={(event) => setNote(event.target.value)} className={`${FIELD} mt-2 !bg-brand-black`} />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <Button
          variant="secondary"
          disabled={!changed || saving}
          busy={saving}
          done={Boolean(lead.note) && !changed}
          onClick={async () => {
            setSaving(true);
            await onChange({ note });
            setSaving(false);
          }}
        >
          {saving ? "Saving…" : lead.note && !changed ? "Note saved" : "Save note"}
        </Button>
        {asking ? (
          <span className="flex flex-wrap items-center gap-4">
            <span className="font-semibold">Delete for good?</span>
            <button type="button" onClick={() => void onDelete()} className="min-h-11 cursor-pointer font-bold text-[var(--error)] underline underline-offset-4">
              Delete
            </button>
            <button type="button" onClick={() => setAsking(false)} className="min-h-11 cursor-pointer font-bold underline underline-offset-4">
              Keep
            </button>
          </span>
        ) : (
          <button type="button" onClick={() => setAsking(true)} className="min-h-11 cursor-pointer text-muted underline-offset-4 hover:text-[var(--error)] hover:underline">
            Delete lead
          </button>
        )}
      </div>
    </article>
  );
}
