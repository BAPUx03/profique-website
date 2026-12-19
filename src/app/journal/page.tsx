import { FinalCta } from "@/components/sections/shared/FinalCta";
import { JournalBrowser } from "@/components/sections/shared/JournalBrowser";
import { PageHero } from "@/components/sections/shared/PageHero";
import { journal } from "@/content/journal";
import { pageMetadata } from "@/lib/metadata";

const intro = "Short, practical notes on branding, packaging and design.";
export const metadata = pageMetadata("Journal", intro, "/journal");

export default function JournalPage() {
  return (
    <main>
      <PageHero title="Journal" intro={intro} />
      <JournalBrowser posts={journal} />
      <FinalCta />
    </main>
  );
}
