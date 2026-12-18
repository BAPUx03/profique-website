import { LegalPage } from "@/components/sections/shared/LegalPage";
import { privacy } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Privacy", "How PROFIQUE handles the details you share with us.", "/privacy");

export default function PrivacyPage() {
  return <LegalPage title="Privacy" sections={privacy} />;
}
