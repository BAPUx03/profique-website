import { LegalPage } from "@/components/sections/shared/LegalPage";
import { terms } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Terms", "The terms for using the PROFIQUE website.", "/terms");

export default function TermsPage() {
  return <LegalPage title="Terms" sections={terms} />;
}
