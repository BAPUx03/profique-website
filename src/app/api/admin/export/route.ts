import { asAdmin, refused } from "@/lib/admin-session";
import type { Lead } from "@/lib/leads";
import { asUser } from "@/lib/supabase";

/** Supabase gives at most 1000 rows at a time. */
const CHUNK = 1000;
const COLUMNS: (keyof Lead)[] = ["created_at", "name", "email", "phone", "company", "needs", "timeline", "status", "note", "message"];

/** A spreadsheet runs a cell that starts with one of these signs as a formula, so it gets a ' in front. */
const cell = (value: unknown) => {
  const text = Array.isArray(value) ? value.join(", ") : String(value ?? "");
  return `"${(/^[=+\-@\t\r]/.test(text) ? `'${text}` : text).replaceAll('"', '""')}"`;
};

/** Every lead as a spreadsheet file. */
export const GET = (request: Request) =>
  asAdmin(request, async (access) => {
    const lines = [COLUMNS.join(",")];
    for (let offset = 0; ; offset += CHUNK) {
      const response = await asUser(access, `leads?select=${COLUMNS.join(",")}&order=created_at.desc,id.desc&limit=${CHUNK}&offset=${offset}`);
      if (!response.ok) return refused(response);
      const leads = (await response.json()) as Lead[];
      lines.push(...leads.map((lead) => COLUMNS.map((column) => cell(lead[column])).join(",")));
      if (leads.length < CHUNK) break;
    }
    // The first sign tells Excel that the file is UTF-8, so names in every script stay readable.
    return new Response(`\uFEFF${lines.join("\r\n")}\r\n`, {
      headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="profique-leads.csv"', "Cache-Control": "no-store" },
    });
  });
