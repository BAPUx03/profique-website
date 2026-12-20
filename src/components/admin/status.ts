import type { Status } from "@/lib/leads";

/** Name and colour of each status, the same everywhere in the panel. */
export const STATUS: Record<Status, { label: string; colour: string }> = {
  new: { label: "New", colour: "#d7ff00" },
  contacted: { label: "Contacted", colour: "#4fb3ff" },
  won: { label: "Won", colour: "#75dba0" },
  lost: { label: "Lost", colour: "#b0b0b0" },
};

export const FIELD = "w-full rounded-md border border-charcoal bg-surface px-4 py-3 text-brand-white placeholder:text-muted";

const relative = new Intl.RelativeTimeFormat("en", { numeric: "auto", style: "short" });

/** "2 hr. ago" for the last week, then the date. */
export function when(iso: string): string {
  const seconds = (new Date(iso).getTime() - Date.now()) / 1000;
  if (seconds > -60) return "now";
  if (seconds > -3600) return relative.format(Math.round(seconds / 60), "minute");
  if (seconds > -86400) return relative.format(Math.round(seconds / 3600), "hour");
  if (seconds > -604800) return relative.format(Math.round(seconds / 86400), "day");
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export const fullDate = (iso: string) => new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit" });
