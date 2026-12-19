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

/** Films on the home page. All of them are on /work. */
const HOME_FILMS = ["revolt-ad", "dhaasu-ad"];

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
      <FilmShowcase title="Ads that move." intro="Tap any film to watch it with sound." groups={[{ name: "All", films: films.filter((film) => HOME_FILMS.includes(film.id)) }]} />
      <PosterMarquee />
      <ReelShowcase />
      <Capabilities />
      <ProcessTrack />
      <JournalPreview />
      <FinalCta />
    </main>
  );
}
