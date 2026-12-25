"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export interface Chapter {
  index: number;
  name: string;
}

/** The top-level sections of a page. Beats without a heading (marquees) are not chapters. */
const SELECTOR = "#content [data-chapter], #content main > section, #content main > header";

/** A section names itself with data-chapter, otherwise its first heading names it. */
function nameOf(element: HTMLElement): string {
  const heading = element.querySelector("h1, h2");
  // Animated titles (SplitReveal) hold the sentence twice: once for screen readers, once in pieces. The first is the clean one.
  const text = heading?.getAttribute("aria-label") ?? heading?.querySelector(".sr-only")?.textContent ?? heading?.textContent;
  return (element.dataset.chapter ?? text ?? "").trim().replace(/\.$/, "");
}

/**
 * The chapter crossing the middle of the screen, for the label in the header.
 * A chapter with data-tone="soft" or "lime" also turns the page itself that colour while it is there (html[data-tone] in globals.css).
 */
export function useChapter(): Chapter | null {
  const pathname = usePathname();
  const [chapter, setChapter] = useState<Chapter | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    const chapters = [...document.querySelectorAll<HTMLElement>(SELECTOR)].filter((element) => nameOf(element));
    let current: Element | null = null;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          const element = target as HTMLElement;
          if (isIntersecting) {
            current = element;
            setChapter({ index: chapters.indexOf(element) + 1, name: nameOf(element) });
            if (element.dataset.tone) root.dataset.tone = element.dataset.tone;
            else delete root.dataset.tone;
          } else if (element === current) {
            // Between chapters, in a marquee or the footer: the label stays, the colour goes.
            current = null;
            delete root.dataset.tone;
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    chapters.forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      delete root.dataset.tone;
      setChapter(null);
    };
  }, [pathname]);

  return chapter;
}
