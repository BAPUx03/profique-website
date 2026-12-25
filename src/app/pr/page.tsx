import { FinalCta } from "@/components/sections/shared/FinalCta";
import { PrStage } from "@/components/sections/shared/PrStage";
import { ReelRing } from "@/components/sections/shared/ReelRing";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "PR & marketing",
  "PR and marketing for public figures, companies and local businesses: reels, stories and posts that keep good work in view.",
  "/pr",
);

export default function PrPage() {
  return (
    <main>
      <PrStage page />
      <ReelRing />
      <FinalCta />
    </main>
  );
}
