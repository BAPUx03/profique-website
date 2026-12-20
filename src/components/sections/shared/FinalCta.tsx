import { DotOpen } from "@/components/motion/DotOpen";
import { Magnetic } from "@/components/motion/Magnetic";
import { SlideLines } from "@/components/motion/SlideLines";
import { Button } from "@/components/ui/Button";

export function FinalCta() {
  return (
    <section data-focus="dark" className="overflow-hidden text-brand-black">
      <DotOpen className="bg-brand-lime">
      <div className="container py-[calc(var(--section-space)*1.4)]">
        <SlideLines
          lines={["Have an idea?", "Let’s make it real."]}
          className="text-[clamp(36px,9.5vw,136px)] leading-none"
        />
        <div className="mt-12 flex flex-wrap items-center gap-4">
          <Magnetic>
            <Button href="/contact#call" variant="dark" size="lg">
              Book a call
            </Button>
          </Magnetic>
          <Magnetic>
            <Button href="/contact#brief" variant="outline-dark" size="lg">
              Send a brief
            </Button>
          </Magnetic>
        </div>
        <p className="mt-8 font-semibold">We usually reply within 24 hours.</p>
      </div>
      </DotOpen>
    </section>
  );
}
