"use client";

import Image from "next/image";
import { useRef } from "react";
import { InviteTag } from "@/components/sections/shared/InviteTag";
import type { SizedImage } from "@/content/types";
import { gsap, useGSAP } from "@/lib/gsap";
import { playInView, whenNear } from "@/lib/play-in-view";

/** Seconds one poster stays in the middle. */
const BEAT = 2.4;
/** Bulbs on each long side of the sign. */
const BULBS = 13;

/** Where a poster stands when it is `r` places from the middle. */
function slot(r: number) {
  const away = Math.abs(r);
  return {
    xPercent: -50 + r * 68,
    rotation: r * 5,
    scale: away === 0 ? 1 : away === 1 ? 0.74 : 0.56,
    opacity: away > 1 ? 0 : 1,
    zIndex: 10 - away,
  };
}

/** Distance from the middle when poster `index` is shown at step `step`, from -2 to 2. */
function place(index: number, step: number, count: number) {
  let r = (((index - step) % count) + count) % count;
  if (r > count / 2) r -= count;
  return r;
}

/** The song line or idea of a poster, from its description "Samrat poster: Kala chashma". */
const caption = (poster: SizedImage) => poster.alt.split(": ").slice(1).join(": ") || poster.alt;

/**
 * Banner for Samrat Namkeen, a poster campaign that casts the packs as film stars: a cinema with a bulb sign.
 * The curtain opens and the posters take turns in the spotlight, each with its film song as the subtitle.
 * Without motion the curtain is open and the first poster stands in the middle.
 */
export function SamratScene({ posters, label, priority = false, invite }: { posters: SizedImage[]; label: string; priority?: boolean; invite?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const build = () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-sam-poster]", root);
        const shades = gsap.utils.toArray<HTMLElement>("[data-sam-shade]", root);
        const subs = gsap.utils.toArray<HTMLElement>("[data-sam-sub]", root);
        const count = cards.length;
        const at = (step: number) => (index: number) => slot(place(index, step, count));
        const show = gsap.timeline({ paused: true, repeat: -1 });
        // Everything waits behind the closed curtain
        show
          .set(cards, { x: 0, y: 0, ...Object.fromEntries(["xPercent", "rotation", "scale", "opacity", "zIndex"].map((key) => [key, (index: number) => at(0)(index)[key as keyof ReturnType<typeof slot>]])) }, 0)
          .set(shades, { opacity: (index: number) => (place(index, 0, count) === 0 ? 0 : 0.55) }, 0)
          .set(subs, { autoAlpha: 0 }, 0)
          .set("[data-sam-curtain]", { x: 0, xPercent: 0 }, 0)
          .set("[data-sam-flash]", { opacity: 0 }, 0)
          .fromTo("[data-sam-sign]", { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "back.out(1.6)" }, 0.1)
          // The curtain opens
          .to("[data-sam-curtain='left']", { xPercent: -100, duration: 1.2, ease: "power3.inOut" }, 0.5)
          .to("[data-sam-curtain='right']", { xPercent: 100, duration: 1.2, ease: "power3.inOut" }, 0.5)
          .fromTo(cards, { y: 40 }, { y: 0, duration: 0.9, ease: "power3.out", stagger: 0.05 }, 0.8);
        let time = 1.6;
        for (let step = 0; step < count; step++) {
          if (step > 0) {
            const target = at(step);
            show
              .to("[data-sam-flash]", { opacity: 0.5, duration: 0.08, yoyo: true, repeat: 1, ease: "none" }, time - 0.05)
              .to(cards, {
                xPercent: (index: number) => target(index).xPercent,
                rotation: (index: number) => target(index).rotation,
                scale: (index: number) => target(index).scale,
                opacity: (index: number) => target(index).opacity,
                duration: 0.8,
                ease: "power3.inOut",
              }, time)
              .set(cards, { zIndex: (index: number) => target(index).zIndex }, time + 0.3)
              .to(shades, { opacity: (index: number) => (place(index, step, count) === 0 ? 0 : 0.55), duration: 0.6 }, time + 0.1);
          }
          const sub = subs[step];
          show
            .fromTo(sub, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: "brand" }, time + 0.6)
            // The star takes a small bow
            .to(cards[step], { y: -8, duration: 0.3, ease: "power2.out", yoyo: true, repeat: 1 }, time + 1.1)
            .to(sub, { autoAlpha: 0, duration: 0.25 }, time + BEAT - 0.2);
          time += BEAT;
        }
        // The curtain closes for the next show
        show
          .to("[data-sam-curtain='left']", { xPercent: 0, duration: 1, ease: "power3.inOut" }, time)
          .to("[data-sam-curtain='right']", { xPercent: 0, duration: 1, ease: "power3.inOut" }, time)
          .to("[data-sam-sign]", { opacity: 0, duration: 0.4 }, time + 0.8)
          .set({}, {}, time + 1.4);

        const lights = gsap
          .timeline({ paused: true })
          .to("[data-sam-bulb='0']", { opacity: 0.25, duration: 0.35, ease: "steps(1)", repeat: -1, yoyo: true }, 0)
          .fromTo("[data-sam-bulb='1']", { opacity: 0.25 }, { opacity: 1, duration: 0.35, ease: "steps(1)", repeat: -1, yoyo: true }, 0)
          .fromTo("[data-sam-beam='left']", { rotation: -14 }, { rotation: 10, duration: 3.2, ease: "sine.inOut", repeat: -1, yoyo: true }, 0)
          .fromTo("[data-sam-beam='right']", { rotation: 14 }, { rotation: -10, duration: 2.7, ease: "sine.inOut", repeat: -1, yoyo: true }, 0);
        return playInView(root, [show, lights]);
      };
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => whenNear(root, build));
    },
    { scope: rootRef },
  );

  const bulbs = (side: string) => (
    <span aria-hidden="true" className={`absolute inset-x-[1.4cqmin] flex justify-between ${side}`}>
      {Array.from({ length: BULBS }, (_, index) => (
        <span key={index} data-sam-bulb={index % 2} className="size-[1.3cqmin] min-h-1 min-w-1 rounded-full bg-[#ffe9a8] shadow-[0_0_1.4cqmin_#ffcf4a]" />
      ))}
    </span>
  );

  return (
    <div
      ref={rootRef}
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      className="absolute inset-0 overflow-hidden [container-type:size]"
      style={{ background: "radial-gradient(ellipse at 50% 45%, #6d0f1d 0%, #3a0710 55%, #17030a 100%)" }}
    >
      {/* Spotlights from the floor */}
      {(["left", "right"] as const).map((side) => (
        <div
          key={side}
          data-sam-beam={side}
          aria-hidden="true"
          className={`absolute bottom-[-6cqh] h-[120cqh] w-[46cqw] opacity-40 mix-blend-screen ${side === "left" ? "left-[2cqw] origin-bottom-left" : "right-[2cqw] origin-bottom-right"}`}
          style={{
            background: "linear-gradient(to top, #fff3c4 0%, #ffd36b55 40%, transparent 85%)",
            clipPath: side === "left" ? "polygon(0 100%, 8% 100%, 100% 0, 40% 0)" : "polygon(92% 100%, 100% 100%, 60% 0, 0 0)",
            rotate: side === "left" ? "-6deg" : "6deg",
          }}
        />
      ))}
      {/* The stage floor */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[24cqh]" style={{ background: "linear-gradient(to top, #0b0105 10%, #2a050c 100%)" }} />

      {/* The bulb sign */}
      <div data-sam-sign className="absolute left-1/2 top-[4cqh] z-20 -translate-x-1/2 whitespace-nowrap rounded-[1.6cqmin] border-[0.5cqmin] border-[#ffcf4a] bg-[#1a0207] px-[4cqmin] py-[2.3cqmin] text-center">
        {bulbs("top-[0.6cqmin]")}
        {bulbs("bottom-[0.6cqmin]")}
        <span className="block text-[max(10px,1.7cqmin)] font-bold uppercase tracking-[0.3em] text-[#ffcf4a]">Now showing</span>
        <span className="block font-heading text-[max(18px,4.6cqmin)] font-extrabold uppercase leading-none tracking-[-0.02em] text-[#fff3c4]">Samrat Namkeen</span>
      </div>

      {/* The posters */}
      <div className="absolute inset-x-0 top-[24cqh] z-10" style={{ height: `min(${invite ? 52 : 60}cqh, 46cqw)` }}>
        {posters.map((poster, index) => {
          const start = slot(place(index, 0, posters.length));
          return (
            <div
              key={poster.src}
              data-sam-poster
              className="absolute left-1/2 top-0 h-full overflow-hidden rounded-[1.4cqmin] shadow-[0_2cqmin_5cqmin_#0009]"
              style={{
                aspectRatio: `${poster.width} / ${poster.height}`,
                transform: `translateX(${start.xPercent}%) rotate(${start.rotation}deg) scale(${start.scale})`,
                opacity: start.opacity,
                zIndex: start.zIndex,
              }}
            >
              <Image src={poster.src} alt="" fill sizes="(min-width: 768px) 24vw, 46vw" priority={priority && index === 0} className="object-cover" />
              <div data-sam-shade aria-hidden="true" className="absolute inset-0 bg-[#17030a]" style={{ opacity: start.xPercent === -50 ? 0 : 0.55 }} />
            </div>
          );
        })}
        {posters.map((poster, index) => (
          <p
            key={poster.src}
            data-sam-sub
            aria-hidden="true"
            className={`absolute left-1/2 top-full z-20 mt-[2cqh] max-w-none -translate-x-1/2 whitespace-nowrap rounded-[0.8cqmin] bg-black/80 px-[2cqmin] py-[0.6cqmin] font-heading text-[max(14px,2.6cqmin)] font-bold italic text-[#ffe14d] ${index ? "invisible opacity-0" : ""}`}
          >
            “{caption(poster)}”
          </p>
        ))}
      </div>

      <div data-sam-flash aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 bg-[#fff3c4] opacity-0" />

      {/* The curtain, open when nothing moves */}
      {(["left", "right"] as const).map((side) => (
        <div
          key={side}
          data-sam-curtain={side}
          aria-hidden="true"
          className={`absolute top-0 z-30 h-full w-[51%] ${side === "left" ? "left-0" : "right-0"}`}
          style={{
            transform: `translateX(${side === "left" ? -100 : 100}%)`,
            background:
              "linear-gradient(to bottom, #0006, transparent 18%), repeating-linear-gradient(90deg, #8e1022 0 2.2cqw, #b3182d 4cqw, #7a0c1c 6.4cqw)",
          }}
        />
      ))}
      {/* The pelmet above the curtain */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 z-30 h-[2.6cqh]" style={{ background: "linear-gradient(#5a0814, #8e1022)" }} />

      {invite ? <InviteTag text={invite} /> : null}
    </div>
  );
}
