import type { ReactNode } from "react";
import { SplitReveal } from "@/components/motion/SplitReveal";

interface PageHeroProps {
  title: string;
  intro?: string;
  /** "long" wraps by word at a smaller size, for article and project titles. */
  size?: "giant" | "long";
  children?: ReactNode;
}

export function PageHero({ title, intro, size = "giant", children }: PageHeroProps) {
  return (
    <header className="container pb-[clamp(32px,4vw,56px)] pt-[clamp(116px,13vw,176px)]">
      <SplitReveal
        text={`${title}.`}
        by={size === "giant" ? "chars" : "words"}
        className={
          size === "giant"
            ? "text-[clamp(56px,14vw,200px)] leading-none"
            : "max-w-[18ch] text-[clamp(40px,7vw,104px)]"
        }
      />
      {intro ? <p className="mt-8 max-w-[52ch] text-lg text-brand-white/80">{intro}</p> : null}
      {children}
    </header>
  );
}
