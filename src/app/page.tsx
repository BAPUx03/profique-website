import { Capabilities } from "@/components/sections/home/Capabilities";
import { Hero } from "@/components/sections/home/Hero";
import { JournalPreview } from "@/components/sections/home/JournalPreview";
import { Manifesto } from "@/components/sections/home/Manifesto";
import { Recognition } from "@/components/sections/home/Recognition";
import { SelectedWork } from "@/components/sections/home/SelectedWork";
import { PosterMarquee } from "@/components/sections/shared/PosterMarquee";
import { FilmShowcase } from "@/components/sections/shared/FilmShowcase";
import { ReelShowcase } from "@/components/sections/shared/ReelShowcase";
import { FinalCta } from "@/components/sections/shared/FinalCta";
import { ProcessTrack } from "@/components/sections/shared/ProcessTrack";
import { films } from "@/content/showcase";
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
      <FilmShowcase index="03" title="Ads that move." intro="Tap any film to watch it with sound." films={films.filter((film) => film.format === "landscape")} />
      <PosterMarquee />
      <ReelShowcase index="04" />
      <Capabilities />
      <ProcessTrack index="06" />
      <JournalPreview />
      <FinalCta />
    </main>
  );
}
