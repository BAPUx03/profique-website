"use client";

import { TransitionLink } from "@/components/motion/TransitionLink";
import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { Button, RollingLabel } from "@/components/ui/Button";
import { useMenu } from "@/components/layout/MenuContext";

/** Scroll distance after which the glass background appears. */
const GLASS_AFTER_PX = 80;
/** Scroll distance after which the header hides on scroll down (and slides back on scroll up). */
const HIDE_AFTER_PX = 200;

export function Header() {
  const { isOpen, toggle } = useMenu();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > GLASS_AFTER_PX);

      if (y <= HIDE_AFTER_PX) {
        setHidden(false);
      } else {
        setHidden(y > lastY);
      }
      lastY = y;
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
        "fixed inset-x-0 top-0 z-[70] h-16 border-b transition-[transform,background-color,border-color,backdrop-filter] duration-[400ms] ease-brand md:h-20",
        scrolled
          ? "border-border bg-[var(--glass-bg)] backdrop-blur-[12px]"
          : "border-transparent bg-transparent",
        isHidden ? "-translate-y-full" : "translate-y-0",
      ].join(" ")}
    >
      <span aria-hidden="true" className="pf-read-line absolute inset-x-0 -bottom-px h-0.5 bg-brand-lime" />
      <div className="container flex h-full items-center justify-between">
        <TransitionLink href="/" data-cursor="link" className="inline-flex">
          <Logo variant="wordmark" color="white" height={27} priority />
        </TransitionLink>

        <div className="flex items-center gap-3">
          <Button variant="primary" size="sm" href="/contact" className="max-md:hidden">
            Start a project
          </Button>

          <button
            type="button"
            onClick={toggle}
            aria-expanded={isOpen}
            aria-controls="site-menu"
            data-cursor="link"
            className="group inline-flex min-h-12 cursor-pointer items-center gap-3 rounded-pill border border-brand-white bg-transparent px-5 py-3 font-body text-[15px] font-bold leading-[1.25] text-brand-white transition-[background-color] duration-fast ease-brand hover:bg-surface active:scale-[0.98]"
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
