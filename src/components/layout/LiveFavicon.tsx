"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { MARK } from "@/lib/mark";
import { inkOn } from "@/lib/tint";

const SIZE = 64;
const FRAMES = 20;
/** The two still pictures of the loop, lime and black, rest longer than the frames of the wipe between them. */
const REST_MS = 1050;
const STEP_MS = 70;
/** What the tab says while the visitor is in another one. */
const AWAY_TITLE = "Still unmistakable.";

/** The mark on a brand's colour, and the same the other way round. */
function brandFrames(colour: string): string[] {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SIZE;
  const context = canvas.getContext("2d");
  if (!context) return [];
  const ink = inkOn(colour);
  return [[colour, ink], [ink, colour]].map(([paper, mark]) => {
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.clearRect(0, 0, SIZE, SIZE);
    context.fillStyle = paper;
    context.beginPath();
    context.roundRect(0, 0, SIZE, SIZE, 14);
    context.fill();
    // The mark is 148 x 119 units.
    context.setTransform(0.32, 0, 0, 0.32, 8.3, 13);
    context.fillStyle = mark;
    context.fill(new Path2D(MARK), "evenodd");
    return canvas.toDataURL("image/png");
  });
}

/**
 * Plays the studio favicon in the browser tab. Most browsers only show the first picture of an animated GIF there,
 * so the frames are set one by one. It stops in a hidden tab, and with reduced motion the still icon stays.
 * While a brand is in the middle of the screen (data-tint), the icon and the address bar of a phone wear its colour.
 */
export function LiveFavicon() {
  const pathname = usePathname();
  const wearRef = useRef<(colour: string | undefined) => void>(undefined);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sheet = new Image();
    let own: string[] = [];
    let frames: string[] = [];
    const worn = new Map<string, string[]>();
    let frame = 0;
    let timer = 0;

    const tick = () => {
      document.querySelectorAll<HTMLLinkElement>('link[rel="icon"]').forEach((link) => (link.href = frames[frame]));
      const wait = frames !== own || frame % (FRAMES / 2) === 0 ? REST_MS : STEP_MS;
      frame = (frame + 1) % frames.length;
      timer = window.setTimeout(tick, wait);
    };
    const start = () => {
      window.clearTimeout(timer);
      if (frames.length > 0 && !document.hidden) tick();
    };

    sheet.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = SIZE;
      const context = canvas.getContext("2d");
      if (!context) return;
      own = Array.from({ length: FRAMES }, (_, index) => {
        context.drawImage(sheet, -index * SIZE, 0);
        return canvas.toDataURL("image/png");
      });
      if (frames.length === 0) frames = own;
      start();
    };
    sheet.src = "/brand/favicon-frames.png";
    wearRef.current = (colour) => {
      if (colour && !worn.has(colour)) worn.set(colour, brandFrames(colour));
      const next = (colour && worn.get(colour)) || own;
      if (next === frames) return;
      frames = next;
      frame = 0;
      start();
    };
    document.addEventListener("visibilitychange", start);
    return () => {
      sheet.onload = null;
      wearRef.current = undefined;
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", start);
    };
  }, []);

  // Which brand crosses the middle of the screen. A card inside a brand's own page is the smaller one, so it wins.
  useEffect(() => {
    const bar = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    const plain = bar?.content;
    const seen = new Set<HTMLElement>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => (isIntersecting ? seen.add(target as HTMLElement) : seen.delete(target as HTMLElement)));
        const colour = [...seen].sort((a, b) => a.offsetHeight - b.offsetHeight)[0]?.dataset.tint;
        if (bar && plain) bar.content = colour ?? plain;
        wearRef.current?.(colour);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document.querySelectorAll<HTMLElement>("[data-tint]").forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      if (bar && plain) bar.content = plain;
      wearRef.current?.(undefined);
    };
  }, [pathname]);

  useEffect(() => {
    let title = "";
    const onChange = () => {
      if (document.hidden) {
        title = document.title;
        document.title = AWAY_TITLE;
      } else if (document.title === AWAY_TITLE) {
        document.title = title;
      }
    };
    document.addEventListener("visibilitychange", onChange);
    return () => document.removeEventListener("visibilitychange", onChange);
  }, []);
  return null;
}
