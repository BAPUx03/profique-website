"use client";

import Image from "next/image";
import { useRef } from "react";
import { InviteTag } from "@/components/sections/shared/InviteTag";
import type { Act } from "@/content/types";
import { gsap, useGSAP } from "@/lib/gsap";
import { playInView, whenNear } from "@/lib/play-in-view";

/** Seconds one act stays on stage. */
const ACT = 4;

/**
 * Banner for a brand with several product lines. Every line is an act with its own colour, name and packs.
 * The next act opens as a circle from below, then its packs jump up. Without motion the first act stands complete.
 */
export function ActScene({ acts, label, priority = false, invite }: { acts: Act[]; label: string; priority?: boolean; invite?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const build = () => {
        const layers = gsap.utils.toArray<HTMLElement>("[data-act]", root);
        const show = gsap.timeline({ paused: true, repeat: -1 });
        layers.forEach((layer, index) => {
          const at = index * ACT;
          const packs = layer.querySelectorAll("[data-act-pack]");
          const letters = layer.querySelectorAll("[data-act-letter]");
          const words = layer.querySelector("[data-act-words]");
          if (layers.length > 1) {
            // The new act covers the one before it, the others wait below.
            layers.forEach((other, place) => show.set(other, { zIndex: place === index ? 2 : place === (index + layers.length - 1) % layers.length ? 1 : 0 }, at));
            show.fromTo(layer, { clipPath: "circle(0% at 50% 100%)" }, { clipPath: "circle(150% at 50% 100%)", duration: 0.9, ease: "power3.inOut", immediateRender: false }, at);
          }
          show
            .fromTo(letters, { yPercent: 120 }, { yPercent: 0, duration: 0.6, ease: "brand", stagger: 0.025 }, at + 0.35)
            .fromTo(words, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "brand" }, at + 0.8)
            .fromTo(packs, { yPercent: 130, rotation: (i: number) => (i % 2 ? 14 : -14), transformOrigin: "50% 100%" }, { yPercent: 0, rotation: 0, duration: 0.8, ease: "back.out(1.5)", stagger: 0.1 }, at + 0.4)
            .to(packs, { yPercent: -7, rotation: (i: number) => (i % 2 ? 2.5 : -2.5), duration: 0.28, ease: "power2.out", yoyo: true, repeat: 1, stagger: 0.12 }, at + 1.9)
            .to(packs, { yPercent: -7, rotation: (i: number) => (i % 2 ? -2.5 : 2.5), duration: 0.28, ease: "power2.out", yoyo: true, repeat: 1, stagger: 0.12 }, at + 2.9);
          if (layers.length === 1) {
            show.to(packs, { yPercent: 130, duration: 0.45, ease: "back.in(1.3)", stagger: 0.06 }, at + ACT + 1).to([...letters], { yPercent: 120, duration: 0.3, ease: "power2.in" }, at + ACT + 1);
            show.to(words, { autoAlpha: 0, duration: 0.3 }, at + ACT + 1);
          }
        });
        show.set({}, {}, layers.length > 1 ? layers.length * ACT : ACT + 1.8);
        return playInView(root, [show]);
      };
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => whenNear(root, build));
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} role={label ? "img" : undefined} aria-label={label || undefined} aria-hidden={label ? undefined : true} data-acts className="absolute inset-0 overflow-hidden [container-type:size]">
      {acts.map((act, index) => {
        // Packs share the width of the stage, so a row of slim bottles and a row of wide bags both fit.
        const ratio = act.items.reduce((sum, item) => sum + item.width / item.height, 0);
        const overlap = act.items.length > 1 ? 0.06 : 0;
        const widest = 88 / (ratio - overlap * (act.items.length - 1));
        return (
          <div key={act.name} data-act className="absolute inset-0 overflow-hidden" style={{ background: act.background, color: act.ink, zIndex: acts.length - index }}>
            <div
              className={`absolute left-1/2 top-[62cqh] -ml-[75cqmax] -mt-[75cqmax] size-[150cqmax] rounded-full opacity-[0.13] ${act.pattern === "rings" ? "pf-rings" : "pf-rays"}`}
            />
            <div className="absolute inset-x-0 top-[5cqh] text-center">
              <span
                className="block overflow-hidden pb-[0.12em] font-heading font-extrabold leading-[0.95] tracking-[-0.045em]"
                style={{ fontSize: `min(${Math.min(17, 150 / act.name.length)}cqw, 17cqh)` }}
              >
                {[...act.name].map((letter, place) => (
                  <span key={place} data-act-letter className="inline-block whitespace-pre">
                    {letter}
                  </span>
                ))}
              </span>
              <span data-act-words className="mx-auto mt-[0.5cqh] block max-w-[84cqw] text-[clamp(14px,1.9cqw,24px)] font-semibold leading-[1.3]">
                {act.line}
              </span>
            </div>
            <div
              className="absolute inset-x-0 flex items-end justify-center"
              style={{ bottom: invite ? "15cqh" : "6cqh", height: `min(${invite ? 47 : 55}cqh, ${widest.toFixed(1)}cqw)` }}
            >
              {act.items.map((item, place) => (
                <div
                  key={item.src}
                  data-act-pack
                  className="relative h-full shrink-0"
                  style={{ aspectRatio: `${item.width} / ${item.height}`, marginLeft: place ? `max(${-(invite ? 47 : 55) * overlap}cqh, ${(-widest * overlap).toFixed(2)}cqw)` : 0 }}
                >
                  <Image src={item.src} alt="" fill sizes={`(min-width: 768px) ${Math.ceil((30 * item.width) / item.height)}vw, ${Math.ceil((45 * item.width) / item.height)}vw`} priority={priority && index === 0} className="object-contain" />
                </div>
              ))}
            </div>
          </div>
        );
      })}
      {invite ? <InviteTag text={invite} /> : null}
    </div>
  );
}
