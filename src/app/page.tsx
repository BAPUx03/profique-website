import { SplitReveal } from "@/components/motion/SplitReveal";
import { Capabilities } from "@/components/sections/home/Capabilities";
import { Hero } from "@/components/sections/home/Hero";
import { JournalPreview } from "@/components/sections/home/JournalPreview";
import { Manifesto } from "@/components/sections/home/Manifesto";
import { Recognition } from "@/components/sections/home/Recognition";
import { SelectedWork } from "@/components/sections/home/SelectedWork";
import { WorkReel } from "@/components/sections/home/WorkReel";
import { PosterMarquee } from "@/components/sections/shared/PosterMarquee";
import { PrStage } from "@/components/sections/shared/PrStage";
import { WebShelf } from "@/components/sections/shared/WebShelf";
import { FinalCta } from "@/components/sections/shared/FinalCta";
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
      <WorkReel />
      <PrStage />
      <PosterMarquee />
      <section className="container py-[clamp(72px,14vw,200px)]">
        <SplitReveal as="h2" by="words" text="Websites and apps people enjoy using." />
        <p className="mt-4 max-w-[52ch] text-lg text-brand-white/80">A property app for India, a courier in London, a foundry full of robots. Every screen gets to the point.</p>
        <WebShelf />
      </section>
      <Capabilities />
      <ProcessTrack />
      <JournalPreview />
      <FinalCta />
    </main>
  );
}
