"use client";

import Image from "next/image";
import { useRef } from "react";
import { InviteTag } from "@/components/sections/shared/InviteTag";
import { cut } from "@/content/art";
import { gsap, useGSAP } from "@/lib/gsap";
import { playInView, whenNear } from "@/lib/play-in-view";

const ball = cut("golmol-ball");
const golMol = cut("frylo-golmol");
const tyfoonz = cut("frylo-tyfoonz-3d");
const TITLE = "Gol Mol";

/** Stars: left and top in percent, size in container units. Fixed, so the page looks the same on the server and in the browser. */
const STARS = Array.from({ length: 46 }, (_, index) => {
  const random = (seed: number) => {
    const value = Math.sin(index * 127.1 + seed * 311.7) * 43758.5453;
    return value - Math.floor(value);
  };
  return { left: random(1) * 100, top: random(2) * 70, size: 0.25 + random(3) * 0.55 };
});

/** Bits of moon dust that fly up when the ball lands: direction in degrees. */
const DUST = [-160, -130, -100, -80, -50, -20];

/**
 * Banner for Frylo, told as the Gol Mol campaign: the papad that went to space. A countdown, the golden ball takes off,
 * circles the sky and lands on the moon. A flag goes up, and the packs float down beside it.
 * Without motion the ball sits on the moon with the flag and both packs.
 */
export function FryloScene({ label, priority = false, invite }: { label: string; priority?: boolean; invite?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const build = () => {
        const high = () => root.clientHeight;
        const wide = () => root.clientWidth;
        const show = gsap
          .timeline({ paused: true, repeat: -1, repeatRefresh: true })
          .set("[data-fr-ball]", { x: 0, y: () => high() * 0.8, rotation: 0, scaleX: 1, scaleY: 1 }, 0)
          .set("[data-fr-flame]", { opacity: 0, scaleY: 0.4 }, 0)
          .set("[data-fr-flag]", { scaleY: 0 }, 0)
          .set("[data-fr-pack]", { y: () => -high(), rotation: (index: number) => (index ? 24 : -24) }, 0)
          .set("[data-fr-letter]", { yPercent: 120 }, 0)
          .set("[data-fr-line]", { autoAlpha: 0 }, 0)
          .set("[data-fr-dust]", { x: 0, y: 0, scale: 0, opacity: 1 }, 0);
        // Countdown
        ["3", "2", "1"].forEach((_, index) => {
          show.fromTo(`[data-fr-count='${index}']`, { autoAlpha: 0, scale: 1.8 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, 0.2 + index * 0.55)
            .to(`[data-fr-count='${index}']`, { autoAlpha: 0, scale: 0.6, duration: 0.2, ease: "power2.in" }, 0.55 + index * 0.55);
        });
        show
          // Lift-off: the flame lights and the ball shakes, then rises
          .to("[data-fr-flame]", { opacity: 1, scaleY: 1, duration: 0.25 }, 1.6)
          .to("[data-fr-flame]", { scaleY: 0.75, duration: 0.08, repeat: 31, yoyo: true, ease: "none" }, 1.85)
          .to("[data-fr-ball]", { x: "+=3", duration: 0.05, repeat: 7, yoyo: true, ease: "none" }, 1.6)
          .to("[data-fr-ball]", { y: () => -high() * 0.38, rotation: 200, duration: 1.1, ease: "power2.inOut" }, 2)
          // One loop around the sky
          .to("[data-fr-ball]", {
            keyframes: [
              { x: () => wide() * 0.3, y: () => -high() * 0.28, duration: 0.45 },
              { x: () => wide() * 0.12, y: () => -high() * 0.12, duration: 0.4 },
              { x: () => -wide() * 0.28, y: () => -high() * 0.2, duration: 0.5 },
              { x: () => -wide() * 0.1, y: () => -high() * 0.4, duration: 0.4 },
            ],
            rotation: 560,
            ease: "sine.inOut",
          }, 3.1)
          // Touchdown
          .to("[data-fr-flame]", { opacity: 0, scaleY: 0.3, duration: 0.3 }, 4.7)
          .to("[data-fr-ball]", { x: 0, y: 0, rotation: 720, duration: 0.8, ease: "bounce.out" }, 4.85)
          .to("[data-fr-ball]", { scaleY: 0.82, scaleX: 1.12, duration: 0.1, yoyo: true, repeat: 1, transformOrigin: "50% 100%" }, 5.12)
          .to("[data-fr-dust]", {
            x: (index: number) => Math.cos((DUST[index] * Math.PI) / 180) * wide() * 0.09,
            y: (index: number) => Math.sin((DUST[index] * Math.PI) / 180) * high() * 0.12,
            scale: 1,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out",
          }, 5.1)
          .to("[data-fr-flag]", { scaleY: 1, duration: 0.5, ease: "back.out(2.2)" }, 5.5)
          .fromTo("[data-fr-cloth]", { skewY: 0 }, { skewY: -6, duration: 0.35, repeat: 5, yoyo: true, ease: "sine.inOut" }, 5.8)
          // The name, then the packs float down without weight
          .to("[data-fr-letter]", { yPercent: 0, duration: 0.6, ease: "brand", stagger: 0.04 }, 5.6)
          .to("[data-fr-line]", { autoAlpha: 1, duration: 0.5 }, 6)
          .to("[data-fr-pack]", { y: 0, rotation: (index: number) => (index ? 5 : -5), duration: 1.6, ease: "power2.out", stagger: 0.25 }, 5.9)
          .to("[data-fr-pack]", { y: -10, rotation: (index: number) => (index ? -2 : 2), duration: 1.1, ease: "sine.inOut", yoyo: true, repeat: 2, stagger: 0.25 }, 7.6)
          .to("[data-fr-ball]", { y: () => -high() * 0.06, duration: 0.3, ease: "power2.out", yoyo: true, repeat: 3 }, 8.1)
          // Everyone floats off for the next mission
          .to("[data-fr-pack]", { y: () => -high(), rotation: (index: number) => (index ? 30 : -30), duration: 1.2, ease: "power2.in", stagger: 0.1 }, 11)
          .to("[data-fr-letter]", { yPercent: -120, duration: 0.4, ease: "power2.in", stagger: 0.03 }, 11.2)
          .to("[data-fr-line]", { autoAlpha: 0, duration: 0.3 }, 11.2)
          .to("[data-fr-flag]", { scaleY: 0, duration: 0.3 }, 11.3)
          .to("[data-fr-ball]", { y: () => -high() * 1.1, duration: 0.9, ease: "power3.in" }, 11.5)
          .set({}, {}, 12.6);

        const sky = gsap.timeline({ paused: true });
        gsap.utils.toArray<HTMLElement>("[data-fr-star]", root).forEach((star, index) => {
          sky.to(star, { opacity: 0.2, duration: 0.8 + (index % 5) * 0.35, ease: "sine.inOut", repeat: -1, yoyo: true }, (index % 7) * 0.3);
        });
        sky.to("[data-fr-moon]", { rotation: 360, duration: 120, ease: "none", repeat: -1 }, 0);
        return playInView(root, [show, sky]);
      };
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => whenNear(root, build));
    },
    { scope: rootRef },
  );

  /** Bottom of the packs and the ball: the top of the moon. */
  const ground = invite ? "24cqh" : "18cqh";

  return (
    <div
      ref={rootRef}
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      className="absolute inset-0 overflow-hidden [container-type:size]"
      style={{ background: "radial-gradient(circle at 70% 120%, #1d5a94 0%, #0b1430 50%, #060a1c 100%)" }}
    >
      {STARS.map((star) => (
        <span
          key={`${star.left}-${star.top}`}
          data-fr-star
          aria-hidden="true"
          className="absolute rounded-full bg-white"
          style={{ left: `${star.left}%`, top: `${star.top}%`, width: `max(2px, ${star.size}cqmin)`, height: `max(2px, ${star.size}cqmin)` }}
        />
      ))}

      {/* The name */}
      <div className="absolute inset-x-0 top-[5cqh] z-10 text-center">
        <span className="block overflow-hidden pb-[0.1em] font-heading text-[min(15cqw,16cqh)] font-extrabold leading-[0.95] tracking-[-0.045em] text-[#ff9a3c]">
          {[...TITLE].map((letter, index) => (
            <span key={index} data-fr-letter className="inline-block whitespace-pre">
              {letter}
            </span>
          ))}
        </span>
        <span data-fr-line className="mt-[0.5cqh] block text-[clamp(14px,1.9cqw,24px)] font-semibold text-white/85">
          The papad that went to space.
        </span>
      </div>

      {/* Countdown */}
      {["3", "2", "1"].map((number, index) => (
        <span
          key={number}
          data-fr-count={index}
          aria-hidden="true"
          className="invisible absolute left-1/2 top-[34cqh] z-20 -translate-x-1/2 font-heading text-[22cqmin] font-extrabold leading-none text-white opacity-0"
        >
          {number}
        </span>
      ))}

      {/* The moon */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 aspect-square w-[max(150cqw,180cqh)] -translate-x-1/2 rounded-full"
        style={{ top: `calc(100cqh - ${ground})`, background: "radial-gradient(circle at 50% 0%, #d9dce6 0%, #a6abbb 40%, #6f7489 100%)", boxShadow: "0 0 8cqmin #9fb8ff55" }}
      >
        <div
          data-fr-moon
          className="absolute inset-0 rounded-full opacity-60"
          style={{
            background:
              "radial-gradient(circle at 46% 3%, #8a8fa2 0 1.6%, transparent 1.8%), radial-gradient(circle at 60% 6%, #8a8fa2 0 1%, transparent 1.2%), radial-gradient(circle at 36% 8%, #8a8fa2 0 2.2%, transparent 2.4%), radial-gradient(circle at 70% 14%, #8a8fa2 0 2.6%, transparent 2.8%), radial-gradient(circle at 25% 18%, #8a8fa2 0 3%, transparent 3.2%), radial-gradient(circle at 54% 12%, #8a8fa2 0 1.2%, transparent 1.4%)",
          }}
        />
      </div>

      {/* The packs */}
      {[golMol, tyfoonz].map((pack, index) => (
        <div
          key={pack.src}
          data-fr-pack
          className={`absolute z-10 ${index ? "right-[max(4cqw,calc(50cqw-58cqh))]" : "left-[max(4cqw,calc(50cqw-58cqh))]"}`}
          style={{ bottom: `calc(${ground} - 3cqh)`, height: invite ? "40cqh" : "46cqh", aspectRatio: `${pack.width} / ${pack.height}`, maxWidth: "34cqw", transform: `rotate(${index ? 5 : -5}deg)` }}
        >
          <Image src={pack.src} alt="" fill sizes="(min-width: 768px) 16vw, 34vw" priority={priority} className="object-contain drop-shadow-[0_2cqmin_2cqmin_#0008]" />
        </div>
      ))}

      {/* The ball, its flame, its flag and the dust it raises */}
      <div className="absolute left-1/2 z-20 w-[19cqmin] -translate-x-1/2" style={{ bottom: ground }}>
        <div data-fr-flag className="absolute bottom-[40%] left-[86%] h-[22cqmin] w-[1.8cqmin] origin-bottom" aria-hidden="true">
          <span className="absolute inset-y-0 left-0 w-[0.5cqmin] min-w-0.5 rounded-full bg-[#e8e8ee]" />
          <span data-fr-cloth className="absolute left-[0.5cqmin] top-0 origin-left whitespace-nowrap rounded-r-[0.6cqmin] bg-[#ee2b24] px-[1.2cqmin] py-[0.5cqmin] font-heading text-[max(10px,2.4cqmin)] font-extrabold leading-none text-[#ffe14d]">
            FRYLO
          </span>
        </div>
        {DUST.map((angle) => (
          <span key={angle} data-fr-dust aria-hidden="true" className="absolute bottom-0 left-[40%] size-[3cqmin] scale-0 rounded-full bg-[#c9ccd8]" />
        ))}
        <div data-fr-ball className="relative aspect-square w-full">
          <span
            data-fr-flame
            aria-hidden="true"
            className="absolute left-1/2 top-[80%] h-[110%] w-[55%] -translate-x-1/2 origin-top opacity-0"
            style={{ background: "radial-gradient(ellipse at 50% 0%, #fff6c2 0%, #ffd23f 25%, #ff7a1a 55%, transparent 72%)", borderRadius: "50% 50% 50% 50% / 30% 30% 70% 70%" }}
          />
          <Image src={ball.src} alt="" fill sizes="20vw" priority={priority} className="rounded-full object-contain" />
        </div>
      </div>

      {invite ? <InviteTag text={invite} /> : null}
    </div>
  );
}
