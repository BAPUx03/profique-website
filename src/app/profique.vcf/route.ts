import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/content/site";
import { vcard } from "@/lib/vcard";

/** vCard lines are at most 75 characters. The rest continues on lines that start with a space. */
const fold = (line: string) => line.match(/^.{1,75}|.{1,74}/g)?.join("\r\n ") ?? line;

/** The studio as a contact for the phone book, with the logo as its picture. */
export async function GET() {
  const logo = await readFile(join(process.cwd(), "public/brand/favicon-512.png"), "base64");
  const card = vcard(["TITLE:Brand and creative studio", `NOTE:${site.tagline}`, `PHOTO;ENCODING=b;TYPE=PNG:${logo}`]);
  return new Response(`${card.map(fold).join("\r\n")}\r\n`, {
    headers: { "Content-Type": "text/vcard; charset=utf-8", "Content-Disposition": `attachment; filename="${site.name}.vcf"` },
  });
}
