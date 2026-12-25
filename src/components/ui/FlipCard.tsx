"use client";

import { useState } from "react";

/**
 * A card that turns over: the title on the front, the explanation on the back. A mouse turns it by hovering,
 * a tap or the keyboard by pressing it. Reduced motion swaps the sides without the turn (global rule).
 */
export function FlipCard({ index, title, text, tone }: { index: string; title: string; text: string; tone: string }) {
  const [turned, setTurned] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={turned}
      onClick={() => setTurned(!turned)}
      onPointerEnter={(event) => event.pointerType === "mouse" && setTurned(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setTurned(false)}
      className="group relative block aspect-[4/5] w-full cursor-pointer text-left [perspective:1400px] md:aspect-[3/4]"
    >
      <span
        className="absolute inset-0 transition-transform duration-[900ms] ease-brand [transform-style:preserve-3d]"
        style={{ transform: turned ? "rotateY(180deg)" : "none" }}
      >
        <span className="absolute inset-0 flex flex-col justify-between rounded-[24px] p-7 [backface-visibility:hidden] md:p-9" style={{ background: tone }}>
          <span className="pf-label">{index}</span>
          <span>
            <span className="pf-display block text-[clamp(36px,4vw,60px)]">{title}</span>
            <span className="pf-label mt-4 block opacity-70">Turn over →</span>
          </span>
        </span>
        <span className="absolute inset-0 flex flex-col justify-end rounded-[24px] border border-border bg-surface p-7 text-brand-white [backface-visibility:hidden] [transform:rotateY(180deg)] md:p-9">
          <span className="pf-label text-brand-lime">{title}</span>
          <span className="mt-4 block text-lg leading-[1.5] text-brand-white/85">{text}</span>
        </span>
      </span>
    </button>
  );
}
