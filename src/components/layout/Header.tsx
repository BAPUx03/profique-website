"use client";

import { TransitionLink } from "@/components/motion/TransitionLink";
import { useEffect, useState } from "react";
import { BrandLockup } from "@/components/brand/BrandLockup";
import { Button, RollingLabel } from "@/components/ui/Button";
import { useMenu } from "@/components/layout/MenuContext";
import { useChapter } from "@/lib/chapters";

/** Scroll distance after which the glass background appears. */
const GLASS_AFTER_PX = 80;
/** Scroll distance after which the header hides on scroll down (and slides back on scroll up). */
const HIDE_AFTER_PX = 200;
/**
 * How far the page has to travel before the header reacts: down to hide it, back up to bring it back.
 * Trackpads kick back a pixel or two when the fingers lift, and pages nudge their own scroll as pictures load;
 * small moves add up instead of counting, so the header only answers a real change of direction.
 */
const HIDE_AFTER_DOWN_PX = 8;
const SHOW_AFTER_UP_PX = 40;

export function Header() {
  const { isOpen, toggle } = useMenu();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const chapter = useChapter();

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > GLASS_AFTER_PX);

      const travelled = y - lastY;
      if (y <= HIDE_AFTER_PX) {
        setHidden(false);
        lastY = y;
      } else if (travelled > HIDE_AFTER_DOWN_PX) {
        setHidden(true);
        lastY = y;
      } else if (travelled < -SHOW_AFTER_UP_PX) {
        setHidden(false);
        lastY = y;
      }
      // Anything smaller waits: lastY stays, so the moves add up until they mean something.
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // The header stays visible while the full-screen menu is open.
  const isHidden = hidden && !isOpen;

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-[70] h-16 border-b transition-[transform,height,background-color,border-color,backdrop-filter] duration-[400ms] ease-brand",
        // Tall and open over the top of the page, slimmer glass once reading starts.
        scrolled
          ? // No grey edge: over lime and soft sections it showed as a dark strip beside the lime reading line.
            "border-transparent bg-[var(--glass-bg)] backdrop-blur-[12px]"
          : "border-transparent bg-transparent md:h-24",
        isHidden ? "-translate-y-full" : "translate-y-0",
      ].join(" ")}
    >
      <span aria-hidden="true" className="pf-read-line absolute inset-x-0 bottom-0 h-0.5 bg-brand-lime" />
      <div className="container flex h-full items-center justify-between">
        <div className="flex min-w-0 items-center gap-6">
          <TransitionLink href="/" className="group inline-flex shrink-0 py-1">
            <BrandLockup />
          </TransitionLink>
          {/* Where you are: the chapter in the middle of the screen. Screen readers have the headings themselves. */}
          {chapter ? (
            <span aria-hidden="true" className="hidden min-w-0 items-center gap-3 overflow-hidden border-l border-border pl-6 lg:flex">
              <span key={`${chapter.index}-${chapter.name}`} className="pf-label pf-chapter-in flex min-w-0 gap-3">
                <span className="text-brand-lime">{String(chapter.index).padStart(2, "0")}</span>
                <span className="max-w-[30ch] truncate text-brand-white/70">{chapter.name}</span>
              </span>
            </span>
          ) : null}
        </div>

        <div className="flex items-center gap-3">
          <Button variant="primary" size="sm" href="/contact" className="max-md:hidden">
            Start a project
          </Button>

          <button
            type="button"
            onClick={toggle}
            aria-expanded={isOpen}
            aria-controls="site-menu"
            className="pf-btn pf-btn-menu group inline-flex min-h-12 cursor-pointer items-center gap-3 rounded-pill border border-brand-white bg-transparent px-5 py-3 font-body text-[15px] font-bold leading-[1.25] text-brand-white transition-[color,border-color,scale] duration-normal ease-brand [--dot:var(--brand-lime)] [--on:var(--brand-black)] active:scale-[0.98]"
          >
            <span aria-hidden="true" className={`relative block size-4 transition-transform duration-normal ease-brand ${isOpen ? "rotate-45" : "rotate-0"}`}>
              <span className="absolute left-0 top-1/2 h-[1.5px] w-4 -translate-y-1/2 bg-current" />
              <span className="absolute left-1/2 top-0 h-4 w-[1.5px] -translate-x-1/2 bg-current" />
            </span>
            <RollingLabel>{isOpen ? "Close" : "Menu"}</RollingLabel>
          </button>
        </div>
      </div>
    </header>
  );
}
