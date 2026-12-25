"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { usePageTransition } from "@/components/layout/PageTransition";
import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useLenis } from "@/components/motion/SmoothScroll";
import { useMenu } from "@/components/layout/MenuContext";
import { navItems, site, socials } from "@/content/site";

const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** What the menu shows for each page: a piece of real work on its own colour. "cover" fills the frame. */
const SHOTS: Record<string, { background: string; src: string; cover?: boolean }> = {
  "/work": { background: "#ffd21f", src: "/work/cut/dhaasu-gulak.webp" },
  "/pr": { background: "#0b0b0b", src: "/work/films/profique-pr.webp", cover: true },
  "/services": { background: "#ff7a32", src: "/work/cut/pb-tub.webp" },
  "/process": { background: "#f7f5ee", src: "/work/cut/sky-mark-fold.webp" },
  "/about": { background: "#d7ff00", src: "/brand/profique-mark-black.svg" },
  "/journal": { background: "#5b1fb8", src: "/work/cut/krinks-korean.webp" },
  "/careers": { background: "#ffcc3d", src: "/work/cut/gulaloo-group.webp" },
  "/contact": { background: "#fff1d6", src: "/work/cut/pb-bear-enjoy.webp" },
};

/**
 * Full-screen navigation overlay.
 * Open: a lime dot grows out of the menu button, the menu follows inside it and the links rise from their masks.
 * Close: the same timeline in reverse, faster. The lime dot beside the links marks the one under the pointer.
 */
export function Menu() {
  const { isOpen, close } = useMenu();
  const lenis = useLenis();
  const pathname = usePathname();
  const { navigate } = usePageTransition();

  const overlayRef = useRef<HTMLDivElement>(null);
  const floodRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const lenisRef = useRef(lenis);
  const navigateRef = useRef(navigate);
  const pendingHrefRef = useRef<string | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const followRef = useRef<((x: number, y: number) => void) | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [time, setTime] = useState<string | null>(null);
  // The pictures are only loaded for people who open the menu.
  const [wasOpened, setWasOpened] = useState(false);
  if (isOpen && !wasOpened) setWasOpened(true);

  useEffect(() => {
    lenisRef.current = lenis;
    navigateRef.current = navigate;
  }, [lenis, navigate]);

  useGSAP(
    () => {
      const overlay = overlayRef.current;
      const flood = floodRef.current;
      if (!overlay || !flood) return;

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const s = reduceMotion ? 0.01 : 1;
      const links = overlay.querySelectorAll<HTMLElement>("[data-menu-link]");
      const footer = overlay.querySelector<HTMLElement>("[data-menu-footer]");
      const preview = overlay.querySelector<HTMLElement>("[data-menu-preview]");
      const fadeIn = [footer, preview].filter((el): el is HTMLElement => el !== null);

      gsap.set([overlay, flood], { visibility: "hidden" });
      gsap.set(links, { yPercent: 110 });
      gsap.set(fadeIn, { opacity: 0 });

      const timeline = gsap.timeline({
        paused: true,
        onStart: () => {
          gsap.set([overlay, flood], { visibility: "visible" });
          lenisRef.current?.stop();
          document.body.style.overflow = "hidden";
        },
        onReverseComplete: () => {
          gsap.set([overlay, flood], { visibility: "hidden" });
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
        .fromTo(flood, { "--open": 0 }, { "--open": 1, duration: 0.75 * s, ease: "power3.inOut" }, 0)
        .fromTo(overlay, { "--open": 0 }, { "--open": 1, duration: 0.75 * s, ease: "power3.inOut" }, 0.13 * s)
        .to(links, { yPercent: 0, duration: 0.8 * s, ease: "brand", stagger: 0.045 * s }, 0.42 * s)
        .to(fadeIn, { opacity: 1, duration: 0.6 * s, ease: "brand" }, `>-${0.2 * s}`);

      timelineRef.current = timeline;
    },
    { scope: overlayRef },
  );

  // The preview follows the pointer with a little lag and leans by how fast it moves sideways.
  useGSAP(() => {
    const preview = previewRef.current;
    if (!preview || !matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const toX = gsap.quickTo(preview, "x", { duration: 0.6, ease: "power3" });
    const toY = gsap.quickTo(preview, "y", { duration: 0.6, ease: "power3" });
    const lean = gsap.quickTo(preview, "rotation", { duration: 0.8, ease: "power3" });
    let lastX = 0;
    followRef.current = (x, y) => {
      toX(x + 32);
      toY(y - preview.offsetHeight / 2);
      lean(gsap.utils.clamp(-10, 10, (x - lastX) * 0.4));
      lastX = x;
    };
    return () => {
      followRef.current = null;
    };
  });

  // The studio's clock, only while the menu is open.
  useEffect(() => {
    if (!isOpen) return;
    const format = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const timer = window.setInterval(tick, 15_000);
    return () => window.clearInterval(timer);
  }, [isOpen]);

  // Play on open, reverse on close.
  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    if (isOpen) {
      const button = document.querySelector('[aria-controls="site-menu"]')?.getBoundingClientRect();
      for (const layer of [overlayRef.current, floodRef.current]) {
        if (!button || !layer) continue;
        layer.style.setProperty("--from-x", `${button.left + 28}px`);
        layer.style.setProperty("--from-y", `${button.top + button.height / 2}px`);
      }
      timeline.timeScale(1).play();
    } else if (timeline.progress() > 0) {
      timeline.timeScale(1.5).reverse();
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

  const followPointer = (event: PointerEvent) => {
    if (event.pointerType === "mouse") followRef.current?.(event.clientX, event.clientY);
  };

  const currentIndex = navItems.findIndex((item) => pathname === item.href || pathname.startsWith(`${item.href}/`));
  const markedIndex = hoveredIndex ?? currentIndex;
  const previewIndex = Math.max(markedIndex, 0);

  return (
    <>
    <div ref={floodRef} aria-hidden="true" className="pf-circle invisible fixed inset-0 z-[60] bg-brand-lime" />
    <div
      ref={overlayRef}
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      onPointerMove={followPointer}
      className="pf-circle invisible fixed inset-0 z-[60] overflow-y-auto overflow-x-hidden bg-brand-black"
    >
      <div className="container flex min-h-full flex-col gap-12 pb-10 pt-24 md:flex-row md:items-end md:justify-between md:pt-28">
        <nav aria-label="Primary" className="relative w-full md:w-[66%]">
          {/* As tall as the list, so a step is a share of its own height. */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 transition-[translate,opacity] duration-500 ease-[cubic-bezier(.34,1.5,.64,1)]"
            style={{ translate: `0 ${((Math.max(markedIndex, 0) + 0.5) / navItems.length) * 100}%`, opacity: markedIndex < 0 ? 0 : 1 }}
          >
            <span className="block size-3 -translate-y-1/2 rounded-full bg-brand-lime md:size-4" />
          </span>
          <ul className="flex flex-col">
            {navItems.map((item, index) => {
              const isCurrent = item.href === pathname;
              const isHovered = hoveredIndex === index;
              const isDimmed = hoveredIndex !== null && !isHovered;

              return (
                <li key={item.href} className="-my-1 overflow-hidden py-1">
                  <Link
                    href={item.href}
                    data-menu-link
                    aria-current={isCurrent ? "page" : undefined}
                    onClick={(event) => handleNavigate(event, item.href)}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    onFocus={() => setHoveredIndex(index)}
                    onBlur={() => setHoveredIndex(null)}
                    className={[
                      "group/link flex items-baseline gap-4 pl-7 no-underline md:gap-6 md:pl-10",
                      "transition-[opacity] duration-normal ease-brand",
                      isDimmed ? "opacity-30" : "opacity-100",
                    ].join(" ")}
                  >
                    <span aria-hidden="true" className="pf-label w-6 shrink-0 text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {/* The shift lives on the inner label: GSAP animates the link itself and writes an inline translate. */}
                    <span
                      className={[
                        "pf-display inline-block text-[clamp(40px,11vw,64px)] transition-[translate,color] duration-normal ease-brand md:text-[min(7.4vw,9svh)]",
                        isHovered ? "translate-x-4 text-brand-lime" : "",
                        isCurrent && !isHovered ? "text-brand-lime" : "",
                      ].join(" ")}
                    >
                      {item.label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div data-menu-footer className="flex flex-col gap-8 border-t border-border pt-8 md:w-[30%] md:max-w-[360px] md:border-t-0 md:pt-0">
          <p className="flex items-center gap-3 font-semibold">
            <span aria-hidden="true" className="relative flex size-2.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-brand-lime opacity-60 motion-reduce:hidden" />
              <span className="relative size-2.5 rounded-full bg-brand-lime" />
            </span>
            We usually reply within 24 hours
          </p>
          <dl className="grid grid-cols-2 gap-6 border-y border-border py-6">
            <div>
              <dt className="pf-label text-muted">Studio</dt>
              <dd className="mt-2 font-semibold">{site.location}</dd>
            </div>
            <div>
              <dt className="pf-label text-muted">Local time</dt>
              <dd className="mt-2 font-semibold tabular-nums">{time ?? "—"} IST</dd>
            </div>
          </dl>
          <a
            href={`mailto:${site.email}`}
            className="py-1 font-heading text-2xl font-bold tracking-[-0.02em] [overflow-wrap:anywhere] underline-offset-[0.22em] hover:text-brand-lime"
          >
            {site.email}
          </a>
          <ul className="flex flex-wrap gap-x-6 gap-y-1 text-base">
            {socials.map((social) => (
              <li key={social.label}>
                <a href={social.href} className="inline-block py-2.5 underline-offset-[0.22em] hover:text-brand-lime">
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* A picture of the page under the pointer rides along with it, leaning into the movement. Mouse only. */}
      <div
        ref={previewRef}
        data-menu-preview
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 hidden aspect-[4/5] w-[min(22vw,320px)] [@media(pointer:fine)]:md:block"
      >
        <div
          className="absolute inset-0 transition-[scale] duration-500 ease-brand"
          style={{ scale: hoveredIndex === null ? 0 : 1 }}
        >
          {navItems.map((item, index) => (
            <div
              key={item.href}
              data-on={previewIndex === index}
              className="pf-menu-shot absolute inset-0 overflow-hidden rounded-[24px]"
              style={{ background: SHOTS[item.href].background }}
            >
              {wasOpened ? (
                <Image
                  src={SHOTS[item.href].src}
                  alt=""
                  fill
                  sizes="320px"
                  loading="eager"
                  unoptimized={SHOTS[item.href].src.endsWith(".svg")}
                  className={`transition-[scale] duration-[900ms] ease-brand ${SHOTS[item.href].cover ? "object-cover" : "object-contain p-[14%]"} ${previewIndex === index ? "scale-100" : "scale-[1.18]"}`}
                />
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </div>
    </>
  );
}
