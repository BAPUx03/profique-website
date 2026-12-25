"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { ReelDialog } from "@/components/sections/shared/ReelShowcase";
import { reels, type Reel } from "@/content/reels";
import { ScrollTrigger } from "@/lib/gsap";

const reelUrl = (reel: Reel) => `https://www.instagram.com/reel/${reel.id}/`;

/**
 * The reels on a ring of phones in 3D (CSS only). The ring turns as the page scrolls past and follows a drag;
 * the phone facing you is lit, the ones turning away fade. A tap plays the reel here (or on Instagram where it must).
 * A drag never counts as a tap. With reduced motion the ring only turns by hand.
 */
export function ReelRing() {
  const rootRef = useRef<HTMLElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, x: 0, offset: 0, moved: false, snap: null as number | null });
  const [open, setOpen] = useState<Reel | null>(null);
  const step = 360 / reels.length;

  useEffect(() => {
    const root = rootRef.current;
    const ring = ringRef.current;
    if (!root || !ring) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = [...ring.children] as HTMLElement[];
    const trigger = ScrollTrigger.create({ trigger: root, start: "top bottom", end: "bottom top" });
    let frame = 0;
    // Turn = scroll share + drag; each phone fades by how far it faces away.
    const render = () => {
      const scrolled = still ? 0 : -trigger.progress * 300;
      // Let go after a drag: the ring settles so one phone faces you.
      if (!drag.current.active && drag.current.moved && drag.current.snap === null) {
        const total = scrolled + drag.current.offset;
        drag.current.snap = drag.current.offset + Math.round(total / step) * step - total;
      }
      if (drag.current.snap !== null) drag.current.offset += (drag.current.snap - drag.current.offset) * 0.14;
      const turn = scrolled + drag.current.offset;
      ring.style.setProperty("--turn", `${turn}deg`);
      cards.forEach((card, index) => {
        const facing = Math.cos(((index * step + turn) * Math.PI) / 180);
        card.style.opacity = String(0.18 + 0.82 * Math.max(facing, 0) ** 1.5);
        card.style.zIndex = String(Math.round(facing * 100) + 100);
      });
      frame = requestAnimationFrame(render);
    };
    // Only works while the ring can be seen.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(render);
    });
    observer.observe(root);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      trigger.kill();
    };
  }, [step]);

  const onDown = (event: PointerEvent) => {
    drag.current = { ...drag.current, active: true, x: event.clientX, moved: false, snap: null };
  };
  const onMove = (event: PointerEvent) => {
    if (!drag.current.active) return;
    const moved = event.clientX - drag.current.x;
    if (Math.abs(moved) > 6) drag.current.moved = true;
    drag.current.offset += moved * 0.35;
    drag.current.x = event.clientX;
  };
  const onUp = () => (drag.current.active = false);

  const choose = (reel: Reel) => {
    if (drag.current.moved) return;
    if (reel.instagramOnly) window.open(reelUrl(reel), "_blank", "noopener,noreferrer");
    else setOpen(reel);
  };

  return (
    <section ref={rootRef} data-chapter="Reels" className="overflow-hidden py-(--section-space)">
      <div className="container">
        <SplitReveal as="h2" by="words" text="Stories that stop the scroll." />
        <p className="mt-4 max-w-[48ch] text-brand-white/80">Short films for food, property, education and public life. Drag the ring, then tap any one to watch it here.</p>
      </div>
      <div
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerLeave={onUp}
        data-cursor="Drag"
        className="relative mt-10 h-[clamp(380px,62svh,620px)] cursor-grab touch-pan-y select-none [perspective:1500px] active:cursor-grabbing md:mt-14"
      >
        <div ref={ringRef} className="pf-ring absolute left-1/2 top-1/2 [transform-style:preserve-3d]" style={{ "--count": reels.length } as CSSProperties}>
          {reels.map((reel, index) => (
            <button
              key={reel.id}
              type="button"
              onClick={() => choose(reel)}
              aria-label={`${reel.instagramOnly ? "Open on Instagram" : "Play reel"}: ${reel.title}`}
              className="pf-ring-card absolute cursor-pointer overflow-hidden rounded-[22px] border border-white/10 bg-surface text-left shadow-[0_24px_50px_rgba(0,0,0,0.5)]"
              style={{ "--i": index } as CSSProperties}
            >
              <Image src={`/reels/${reel.id}.webp`} alt="" fill sizes="220px" draggable={false} className="object-cover" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-4 pt-12">
                <span className="block text-[15px] font-semibold leading-tight text-brand-white">{reel.title}</span>
                <span className="block text-[13px] text-brand-white/65 [overflow-wrap:anywhere]">@{reel.handle}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
      {open ? <ReelDialog list={reels} reel={open} onChange={setOpen} onClose={() => setOpen(null)} /> : null}
    </section>
  );
}
