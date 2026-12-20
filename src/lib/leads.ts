/* What the admin panel and its addresses on the server agree on. */

export const statuses = ["new", "contacted", "won", "lost"] as const;
export type Status = (typeof statuses)[number];

export interface Lead {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  needs: string[];
  timeline: string;
  message: string;
  status: Status;
  note: string;
}

export interface LeadPage {
  leads: Lead[];
  /** There are older ones after these. */
  more: boolean;
  counts: Record<Status, number>;
}

export const NOTE_LIMIT = 4000;
