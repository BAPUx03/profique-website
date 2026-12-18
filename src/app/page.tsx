import { Capabilities } from "@/components/sections/home/Capabilities";
import { Hero } from "@/components/sections/home/Hero";
import { JournalPreview } from "@/components/sections/home/JournalPreview";
import { Manifesto } from "@/components/sections/home/Manifesto";
import { Recognition } from "@/components/sections/home/Recognition";
import { SelectedWork } from "@/components/sections/home/SelectedWork";
import { CultureMarquee } from "@/components/sections/shared/CultureMarquee";
import { ReelShowcase } from "@/components/sections/shared/ReelShowcase";
import { FinalCta } from "@/components/sections/shared/FinalCta";
import { NumbersBand } from "@/components/sections/shared/NumbersBand";
import { ProcessTrack } from "@/components/sections/shared/ProcessTrack";
import { site } from "@/content/site";

export const metadata = { alternates: { canonical: "/" } };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/brand/favicon-512.png`,
  description: site.description,
  email: site.email,
};

export default function HomePage() {
  return (
    <main className="bg-brand-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Recognition />
      <Manifesto />
      <SelectedWork />
      <ReelShowcase index="03" />
      <CultureMarquee />
      <Capabilities />
      <ProcessTrack index="05" />
      <NumbersBand />
      <JournalPreview />
      <FinalCta />
    </main>
  );
}
