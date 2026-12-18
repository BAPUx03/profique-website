import { FinalCta } from "@/components/sections/shared/FinalCta";
import { JournalBrowser } from "@/components/sections/shared/JournalBrowser";
import { PageHero } from "@/components/sections/shared/PageHero";
import { journal } from "@/content/journal";
import { pageMetadata } from "@/lib/metadata";

const intro = "Short notes on brands, design and the work behind the work.";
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
