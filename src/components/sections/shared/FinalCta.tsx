import { DotOpen } from "@/components/motion/DotOpen";
import { Magnetic } from "@/components/motion/Magnetic";
import { SlideLines } from "@/components/motion/SlideLines";
import { FinaleDot } from "@/components/sections/home/FinaleDot";
import { Button } from "@/components/ui/Button";

/**
 * The lime invitation at the end of every page. With `finale` (the homepage) it closes the story told by the dot:
 * the full stop of the last line is a 3D sphere that follows the pointer, and the whole section leads to Contact.
 */
export function FinalCta({ finale = false }: { finale?: boolean }) {
  return (
    <section data-chapter="Contact" data-focus="dark" className="overflow-hidden text-brand-black">
      <DotOpen className="relative bg-brand-lime">
        {finale ? <FinaleDot /> : null}
        {/* Above the section link, which takes the clicks the text and buttons do not. */}
        <div className={`container relative z-[2] py-[calc(var(--section-space)*1.4)] ${finale ? "pointer-events-none min-h-[90svh] content-center [&_a]:pointer-events-auto" : ""}`}>
          <SlideLines
            lines={["Have an idea?", finale ? "Let’s make it real" : "Let’s make it real."]}
            end={finale ? <span data-finale-dot className="pf-dot !bg-brand-black" /> : null}
            className={finale ? "pf-display text-[clamp(44px,11vw,184px)]" : "text-[clamp(36px,9.5vw,136px)] leading-none"}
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
