import { briefSchema } from "@/lib/brief";

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const result = briefSchema.safeParse(body);
  if (!result.success) {
    return Response.json({ ok: false, error: "Some answers are missing or invalid." }, { status: 400 });
  }

  // TODO: replace with an email service. Until then a brief only reaches the server log.
  console.info("New project brief", result.data);
  return Response.json({ ok: true });
}
