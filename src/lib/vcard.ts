import { site } from "@/content/site";

/** The studio as a contact for a phone book. `extra` lines go before the end. */
export function vcard(extra: string[] = []): string[] {
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:;${site.name};;;`,
    `FN:${site.name}`,
    `ORG:${site.name}`,
    `TEL;TYPE=WORK,VOICE:${site.phone.replaceAll(" ", "")}`,
    `EMAIL;TYPE=WORK:${site.email}`,
    `URL:${site.url}`,
    ...extra,
    "END:VCARD",
  ];
}
