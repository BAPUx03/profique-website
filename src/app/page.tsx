import { Disciplines } from "@/components/sections/home/Disciplines";
import { Hero } from "@/components/sections/home/Hero";
import { Manifesto } from "@/components/sections/home/Manifesto";
import { Numbers } from "@/components/sections/home/Numbers";
import { ProcessPath } from "@/components/sections/home/ProcessPath";
import { SelectedWork } from "@/components/sections/home/SelectedWork";
import { FinalCta } from "@/components/sections/shared/FinalCta";
import { PrStage } from "@/components/sections/shared/PrStage";
import { aboutNumbers } from "@/content/about";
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
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      {/* One story in eight chapters: promise, proof, how, invitation. The hero must stay right before the manifesto: its 3D mark flies into it. */}
      <Hero />
      <Manifesto />
      <SelectedWork />
      <Numbers items={aboutNumbers} />
      <Disciplines />
      <PrStage />
      <ProcessPath />
      <FinalCta finale />
    </main>
  );
}
