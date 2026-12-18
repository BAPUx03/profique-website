import { Capabilities } from "@/components/sections/home/Capabilities";
import { Hero } from "@/components/sections/home/Hero";
import { JournalPreview } from "@/components/sections/home/JournalPreview";
import { Manifesto } from "@/components/sections/home/Manifesto";
import { Recognition } from "@/components/sections/home/Recognition";
import { SelectedWork } from "@/components/sections/home/SelectedWork";
import { CultureMarquee } from "@/components/sections/shared/CultureMarquee";
import { FinalCta } from "@/components/sections/shared/FinalCta";
import { NumbersBand } from "@/components/sections/shared/NumbersBand";
import { ProcessTrack } from "@/components/sections/shared/ProcessTrack";

export default function HomePage() {
  return (
    <main className="bg-brand-black">
      <Hero />
      <Recognition />
      <Manifesto />
      <SelectedWork />
      <CultureMarquee />
      <Capabilities />
      <ProcessTrack />
      <NumbersBand />
      <JournalPreview />
      <FinalCta />
    </main>
  );
}
