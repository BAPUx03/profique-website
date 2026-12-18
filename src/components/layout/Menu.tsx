"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { usePageTransition } from "@/components/layout/PageTransition";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useLenis } from "@/components/motion/SmoothScroll";
import { useMenu } from "@/components/layout/MenuContext";
import { Logo } from "@/components/ui/Logo";

const NAV_ITEMS = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Process", href: "/process" },
  { label: "About", href: "/about" },
  { label: "Journal", href: "/journal" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
] as const;

const CONTACT_EMAIL = "hello@profique.com";

// Placeholder social URLs. Replace with the real profiles.
const SOCIAL_LINKS = [
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Behance", href: "#" },
] as const;

const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Full-screen navigation overlay.
 * Open: clip-path wipe, links rise from masks, footer and preview fade in last.
 * Close: the same timeline in reverse, 25% faster.
 */
export function Menu() {
  const { isOpen, close } = useMenu();
  const lenis = useLenis();
  const pathname = usePathname();
  const { navigate } = usePageTransition();

  const overlayRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const lenisRef = useRef(lenis);
  const navigateRef = useRef(navigate);
  const pendingHrefRef = useRef<string | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    lenisRef.current = lenis;
    navigateRef.current = navigate;
  }, [lenis, navigate]);

  useGSAP(
    () => {
      const overlay = overlayRef.current;
      if (!overlay) return;

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const s = reduceMotion ? 0.01 : 1;
      const links = overlay.querySelectorAll<HTMLElement>("[data-menu-link]");
      const footer = overlay.querySelector<HTMLElement>("[data-menu-footer]");
      const preview = overlay.querySelector<HTMLElement>("[data-menu-preview]");
      const fadeIn = [footer, preview].filter((el): el is HTMLElement => el !== null);

      gsap.set(overlay, { clipPath: "inset(0 0 100% 0)", visibility: "hidden" });
      gsap.set(links, { yPercent: 110 });
      gsap.set(fadeIn, { opacity: 0 });

      const timeline = gsap.timeline({
        paused: true,
        onStart: () => {
          gsap.set(overlay, { visibility: "visible" });
          lenisRef.current?.stop();
          document.body.style.overflow = "hidden";
        },
        onReverseComplete: () => {
          gsap.set(overlay, { visibility: "hidden" });
          lenisRef.current?.start();
          document.body.style.overflow = "";

          const next = pendingHrefRef.current;
          if (next) {
            pendingHrefRef.current = null;
            navigateRef.current(next);
          }
        },
      });

      timeline
        .to(overlay, { clipPath: "inset(0 0 0 0)", duration: 0.7 * s, ease: "brand" }, 0)
        .to(links, { yPercent: 0, duration: 0.8 * s, ease: "brand", stagger: 0.06 * s }, 0.2 * s)
        .to(fadeIn, { opacity: 1, duration: 0.6 * s, ease: "brand" }, `>-${0.2 * s}`);

      timelineRef.current = timeline;
    },
    { scope: overlayRef },
  );

  // Play on open, reverse on close.
  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    if (isOpen) {
      timeline.timeScale(1).play();
    } else if (timeline.progress() > 0) {
      timeline.timeScale(1.25).reverse();
    }
  }, [isOpen]);

  // Focus management, focus trap and Escape while open.
  useEffect(() => {
    if (!isOpen) return;
    const overlay = overlayRef.current;
    if (!overlay) return;

    const returnFocusTo = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    // Make the overlay visible now so focus can land on it before the wipe finishes.
    overlay.style.visibility = "visible";

    const getFocusable = () => Array.from(overlay.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
    getFocusable()[0]?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab") return;

      const items = getFocusable();
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;

      const active = document.activeElement;
      const outside = !(active instanceof Node) || !overlay.contains(active);
      if (event.shiftKey && (active === first || outside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || outside)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      returnFocusTo?.focus({ preventScroll: true });
    };
  }, [isOpen, close]);

  // Click: close the menu first, then navigate once the wipe has reversed.
  const handleNavigate = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    if (href !== pathname) {
      pendingHrefRef.current = href;
    }
    close();
  };

  const previewIndex = hoveredIndex;

  return (
    <div
      ref={overlayRef}
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="invisible fixed inset-0 z-[60] overflow-y-auto bg-brand-black"
    >
      <div className="mx-auto flex min-h-full w-full max-w-[1280px] flex-col justify-between gap-16 px-[clamp(20px,4vw,64px)] pb-10 pt-28">
        <div className="flex flex-1 flex-col gap-8 md:flex-row md:items-center md:justify-between md:gap-12">
          <nav aria-label="Primary" className="w-full md:w-[60%]">
            <ul className="flex flex-col">
              {NAV_ITEMS.map((item, index) => {
                const isCurrent = item.href === pathname;
                const isHovered = hoveredIndex === index;
                const isDimmed = hoveredIndex !== null && !isHovered;

                return (
                  <li key={item.href} className="-mx-2 -my-2 overflow-hidden px-2 py-2">
                    <Link
                      href={item.href}
                      data-menu-link
                      data-cursor="link"
                      aria-current={isCurrent ? "page" : undefined}
                      onClick={(event) => handleNavigate(event, item.href)}
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      onFocus={() => setHoveredIndex(index)}
                      onBlur={() => setHoveredIndex(null)}
                      className={[
                        "inline-flex items-center gap-4 font-heading font-bold leading-[1.08] tracking-[-0.035em]",
                        "text-[clamp(36px,10vw,56px)] md:text-[clamp(40px,6vw,88px)]",
                        "transition-[opacity] duration-normal ease-brand",
                        isDimmed ? "opacity-35" : "opacity-100",
                      ].join(" ")}
                    >
                      <span className="w-[2ch] font-body text-sm font-bold tabular-nums text-brand-lime">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {/* The shift lives on the inner label: GSAP animates the link itself and writes an inline translate. */}
                      <span
                        className={[
                          "inline-block transition-[translate,color] duration-normal ease-brand",
                          isHovered ? "translate-x-4 text-brand-lime" : "",
                          isCurrent && !isHovered ? "text-brand-lime" : "",
                        ].join(" ")}
                      >
                        {item.label}
                      </span>
                      {isCurrent ? (
                        <span aria-hidden="true" className="ml-1 inline-block size-2 rounded-full bg-brand-lime" />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div
            data-menu-preview
            aria-hidden="true"
            className="relative hidden aspect-[4/5] w-[40%] max-w-[480px] md:block"
          >
            {NAV_ITEMS.map((item, index) => (
              <div
                key={item.href}
                className={[
                  "absolute inset-0 flex flex-col justify-between rounded-lg border border-border p-8",
                  "bg-linear-to-br from-surface via-charcoal to-brand-black",
                  "transition-[opacity,transform] duration-normal ease-brand",
                  previewIndex === index ? "scale-100 opacity-100" : "scale-[0.97] opacity-0",
                ].join(" ")}
              >
                <Logo variant="mark" color="lime" height={64} alt="" />
                <span className="font-heading text-[clamp(28px,3vw,44px)] font-bold leading-[1.08] tracking-[-0.035em]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div
          data-menu-footer
          className="flex flex-col gap-6 border-t border-border pt-8 md:flex-row md:items-center md:justify-between"
        >
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            data-cursor="link"
            className="font-heading text-2xl font-bold tracking-[-0.02em] underline-offset-[0.22em] hover:text-brand-lime md:text-3xl"
          >
            {CONTACT_EMAIL}
          </a>
          <ul className="flex flex-wrap gap-6 font-body text-base">
            {SOCIAL_LINKS.map((social) => (
              <li key={social.label}>
                <a href={social.href} data-cursor="link" className="underline-offset-[0.22em] hover:text-brand-lime">
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-muted">Based in India</p>
        </div>
      </div>
    </div>
  );
}
