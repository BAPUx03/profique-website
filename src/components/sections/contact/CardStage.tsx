"use client";

import { useRef, useState, type ReactNode } from "react";
import { PfIcon } from "@/components/brand/PfIcon";
import { Button } from "@/components/ui/Button";
import { SaveContact } from "@/components/ui/SaveContact";
import { site } from "@/content/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { WORDMARK } from "@/lib/wordmark";

/** How far the card leans towards the pointer, in degrees. */
const LEAN = 11;

/** Cards that fan out behind the large one, in colours of our brands. */
const DECK = [
  { colour: "#8a35ff", rotation: 13, x: 7, y: 5 },
  { colour: "#ff7a32", rotation: 6.5, x: 3.5, y: 2 },
];

const FACE = "absolute inset-0 overflow-hidden rounded-[20px] [backface-visibility:hidden]";

export function CardStage({ code, children }: { code: { size: number; path: string }; children?: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  /** Half turns made so far. An odd number shows the back. */
  const turns = useRef(0);
  const [back, setBack] = useState(false);
  const [saved, setSaved] = useState(false);

  useGSAP(
    (_context, safe) => {
      const stage = rootRef.current?.querySelector<HTMLElement>("[data-stage]");
      if (!stage || !safe) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const deal = gsap
          .timeline({ paused: true })
          .from("[data-body]", { y: 70, rotation: -7, rotationY: -180, duration: 1.2, ease: "brand" })
          .fromTo("[data-stage] [data-icon-ring]", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" }, 0.6);
        gsap.utils.toArray<HTMLElement>("[data-deck]", stage).forEach((card, index) => {
          deal.from(card, { rotation: 0, x: 0, y: 0, opacity: 0, duration: 1, ease: "back.out(1.5)" }, 0.75 + index * 0.08);
        });
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (!entry.isIntersecting) return;
            observer.disconnect();
            deal.play();
          },
          { threshold: 0.3 },
        );
        observer.observe(stage);
        return () => observer.disconnect();
      });

      mm.add("(prefers-reduced-motion: no-preference) and (hover: hover)", () => {
        const to = (property: string) => gsap.quickTo("[data-lean]", property, { duration: 0.6, ease: "power3.out" });
        const leanX = to("rotationX");
        const leanY = to("rotationY");
        const onMove = safe((event: PointerEvent) => {
          const box = stage.getBoundingClientRect();
          const x = (event.clientX - box.left) / box.width;
          const y = (event.clientY - box.top) / box.height;
          leanX((0.5 - y) * 2 * LEAN);
          leanY((x - 0.5) * 2 * LEAN);
          stage.style.setProperty("--shine-x", `${x * 100}%`);
          stage.style.setProperty("--shine-y", `${y * 100}%`);
        }) as (event: PointerEvent) => void;
        const onLeave = safe(() => {
          leanX(0);
          leanY(0);
        }) as () => void;
        stage.addEventListener("pointermove", onMove, { passive: true });
        stage.addEventListener("pointerleave", onLeave);
        return () => {
          stage.removeEventListener("pointermove", onMove);
          stage.removeEventListener("pointerleave", onLeave);
        };
      });
    },
    { scope: rootRef },
  );

  const turn = (halfTurns: number) => {
    turns.current += halfTurns;
    setBack(turns.current % 2 === 1);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(rootRef.current!.querySelector("[data-turn]"), { rotationY: turns.current * 180, duration: still ? 0 : 0.5 + halfTurns * 0.35, ease: "back.out(1.3)", overwrite: true });
  };

  return (
    <div ref={rootRef} className={children ? "grid items-center gap-x-12 gap-y-12 md:grid-cols-2 lg:gap-x-20" : undefined}>
      {/* The button below does the same for the keyboard. Everything printed on the card is also in the list above it. */}
      <div data-stage aria-hidden="true" onClick={() => turn(1)} className={`pf-card relative aspect-[1.7] cursor-pointer select-none ${children ? "w-[88%] max-w-[560px]" : "w-full max-w-[440px]"}`}>
        {children
          ? DECK.map(({ colour, rotation, x, y }) => (
              <div key={colour} data-deck className="absolute inset-0 rounded-[20px]" style={{ background: colour, transform: `translate(${x}%, ${y}%) rotate(${rotation}deg)` }} />
            ))
          : null}
        <div data-body className="size-full [transform-style:preserve-3d]">
          <div data-lean className="size-full [transform-style:preserve-3d]">
            <div data-turn className="relative size-full [transform-style:preserve-3d]">
              <div className={`${FACE} pf-card-shine bg-brand-lime text-brand-black`}>
                <PfIcon weight={34} className="absolute right-[7%] top-[12%] h-[58%] w-auto" />
                <svg viewBox="181 6 400 110.5" fill="currentColor" className="absolute left-[7%] top-[13%] w-[34%]">
                  {WORDMARK.slice(1).map((letter) => (
                    <path key={letter.x} d={letter.d} />
                  ))}
                </svg>
                <p className="absolute bottom-[10%] left-[7%] font-heading text-[clamp(15px,5.4cqw,30px)] font-bold leading-[1.1] tracking-[-0.02em]">{site.tagline}</p>
              </div>
              <div className={`${FACE} flex items-center gap-[6%] bg-brand-white p-[6%] text-brand-black [transform:rotateY(180deg)]`}>
                <svg viewBox={`0 0 ${code.size} ${code.size}`} shapeRendering="crispEdges" fill="currentColor" data-code className="h-full w-auto flex-none">
                  <path d={code.path} />
                </svg>
                <div className="flex h-full min-w-0 flex-col justify-between">
                  <p className="font-heading text-[clamp(15px,5cqw,28px)] font-bold leading-[1.15] tracking-[-0.02em]">Scan to save us.</p>
                  <p className="@max-[330px]:hidden text-[clamp(11px,3.1cqw,17px)] font-semibold leading-[1.5]">
                    {site.phone}
                    <br />
                    {site.email}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        {children}
        <div className="mt-7 flex flex-wrap gap-3">
          <SaveContact
            onSave={() => {
              setSaved(true);
              turn(2);
            }}
          />
          <Button variant="secondary" onClick={() => turn(1)}>
            {back ? "Show the front" : "Show QR code"}
          </Button>
        </div>
        <p role="status" className="mt-4 text-[15px] text-muted">
          {saved ? "Open the card and press save to add us to your contacts." : "On a computer? Scan the code with your phone."}
        </p>
      </div>
    </div>
  );
}
