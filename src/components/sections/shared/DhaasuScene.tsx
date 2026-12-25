"use client";

import Image from "next/image";
import { useRef } from "react";
import { cut } from "@/content/art";
import { dhaasuLogo, skater } from "@/content/dhaasu";
import { gsap, useGSAP } from "@/lib/gsap";
import { playInView, whenNear } from "@/lib/play-in-view";

/** Two line-ups. They take turns, so six packs fit on one small stage. */
const SETS = [
  [cut("dhaasu-gulak"), cut("dhaasu-sawari"), cut("dhaasu-katori")],
  [cut("dhaasu-mood"), cut("dhaasu-wheels"), cut("dhaasu-jalpari")],
];

/** Free gifts in the air: left and top in percent, size in percent of the short side, turn in degrees. */
const GIFTS = [
  [5, 12, 9, -14],
  [46, 7, 7, 12],
  [90, 30, 8, 16],
  [43, 50, 6, -10],
];

/**
 * Banner for Dhaasu: the mascot skates in, the logo lands, the packs jump up and the free gifts fly.
 * He jumps four times, rides off and starts again. Without motion it shows the full picture.
 */
export function DhaasuScene({ label, priority = false, invite = false }: { label: string; priority?: boolean; invite?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const build = () => {
        const JUMP = 1.3;
        const show = gsap.timeline({ paused: true, repeat: -1 });
        show
          .fromTo("[data-dh-rider]", { xPercent: -190, yPercent: 0, rotation: -10 }, { xPercent: 0, rotation: 0, duration: 1.1, ease: "power3.out" }, 0)
          .fromTo("[data-dh-logo]", { scale: 2.2, opacity: 0, rotation: -8 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.5, ease: "power4.in" }, 0.6)
          .to("[data-dh-logo]", { scale: 1.06, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.out" }, 1.1)
          .fromTo("[data-dh-set='0'] [data-dh-pack]", { yPercent: 185, scale: 0.7, rotation: 0, transformOrigin: "50% 100%" }, { yPercent: 0, scale: 1, duration: 0.7, ease: "back.out(1.7)", stagger: 0.12 }, 1.15)
          .set("[data-dh-set='1'] [data-dh-pack]", { yPercent: 185, rotation: 0, transformOrigin: "50% 100%" }, 0)
          .to("[data-dh-set='0'] [data-dh-pack]", { yPercent: 185, rotation: 0, duration: 0.35, ease: "back.in(1.4)", stagger: 0.06 }, 5.0)
          .to("[data-dh-set='1'] [data-dh-pack]", { yPercent: 0, scale: 1, duration: 0.6, ease: "back.out(1.7)", stagger: 0.08 }, 5.4)
          .fromTo("[data-dh-gift]", { scale: 0, opacity: 1 }, { scale: 1, duration: 0.6, ease: "back.out(2.4)", stagger: 0.08 }, 1.5);
        for (let jump = 0; jump < 4; jump++) {
          const at = 2.3 + jump * JUMP + (jump > 1 ? 0.9 : 0);
          show
            .to("[data-dh-rider]", { yPercent: -13, rotation: -9, duration: 0.38, ease: "power2.out" }, at)
            .to("[data-dh-rider]", { yPercent: 0, rotation: 0, duration: 0.34, ease: "power2.in" }, at + 0.38)
            // The packs feel the landing, one after another
            .to(`[data-dh-set="${jump < 2 ? 0 : 1}"] [data-dh-pack]`, { yPercent: -12, rotation: jump % 2 ? -4 : 4, duration: 0.2, ease: "power2.out", yoyo: true, repeat: 1, stagger: 0.07 }, at + 0.7);
        }
        const out = 3.2 + 4 * JUMP + 0.2;
        show
          .to("[data-dh-rider]", { xPercent: 420, rotation: -6, duration: 1, ease: "power2.in" }, out)
          .to("[data-dh-set='1'] [data-dh-pack]", { yPercent: 185, duration: 0.4, ease: "back.in(1.4)", stagger: 0.07 }, out + 0.35)
          .to("[data-dh-gift]", { scale: 0, duration: 0.3, stagger: 0.05 }, out + 0.35)
          .to("[data-dh-logo]", { scale: 0.6, opacity: 0, duration: 0.35, ease: "power2.in" }, out + 0.7);

        const street = gsap.timeline({ paused: true }).fromTo("[data-dh-road]", { x: 0 }, { x: -160, duration: 1.1, ease: "none", repeat: -1 }, 0);
        gsap.utils.toArray<HTMLElement>("[data-dh-drift]", root).forEach((gift, index) => {
          street.to(gift, { y: index % 2 ? 14 : -14, rotation: index % 2 ? 10 : -10, duration: 1.6 + index * 0.25, ease: "sine.inOut", yoyo: true, repeat: -1 }, 0);
        });
        return playInView(root, [show, street]);
      };
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => whenNear(root, build));
    },
    { scope: rootRef },
  );

  return (
    <div
      ref={rootRef}
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      data-dhaasu
      className="absolute inset-0 overflow-hidden text-[#ff7a00] [container-type:size]"
      style={{ background: "linear-gradient(160deg, #ffe14d 0%, #ffb800 100%)" }}
    >
      <div aria-hidden="true" className="pf-rays absolute left-1/2 top-1/2 -ml-[75cqmax] -mt-[75cqmax] size-[150cqmax] rounded-full opacity-[0.22]" />

      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[16cqh] bg-[#1d2f66]">
        <div className="h-[1.6cqh] bg-[#e11820]" />
        <div
          data-dh-road
          className="absolute -right-40 left-0 top-1/2 h-[1.4cqh] opacity-60"
          style={{ background: "repeating-linear-gradient(90deg, #fff6d6 0 90px, transparent 90px 160px)" }}
        />
      </div>

      {GIFTS.map(([left, top, size, turn]) => (
        <div key={`${left}-${top}`} data-dh-drift aria-hidden="true" className="absolute" style={{ left: `${left}%`, top: `${top}%`, width: `${size}cqmin` }}>
          <div data-dh-gift>
            <svg viewBox="0 0 60 60" className="block w-full" style={{ rotate: `${turn}deg` }}>
              <rect x="6" y="24" width="48" height="32" rx="5" fill="#ff2d6f" />
              <rect x="3" y="15" width="54" height="13" rx="4" fill="#fff6d6" />
              <path d="M25 15h10v41H25Z" fill="#1d2f66" />
              <path d="M30 15C22 15 14 12 16 6s12-2 14 9c2-11 12-15 14-9s-6 9-14 9Z" fill="none" stroke="#1d2f66" strokeWidth="4" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      ))}

      <div className="pf-dh-logo absolute">
        <div data-dh-logo>
          <Image src={dhaasuLogo.src} alt="" width={dhaasuLogo.width} height={dhaasuLogo.height} sizes="(min-width: 768px) 42vw, 50vw" priority={priority} className="h-auto w-full" />
        </div>
      </div>

      {SETS.map((packs, set) => (
        <div key={set} data-dh-set={set} className={`pf-dh-packs absolute flex items-end ${set ? "pf-dh-second" : ""}`}>
          {packs.map((pack, index) => (
            <div key={pack.src} data-dh-pack className={`h-full ${index === 1 ? "pf-dh-middle" : ""}`}>
              <Image src={pack.src} alt="" width={pack.width} height={pack.height} sizes="(min-width: 768px) 16vw, 24vw" priority={priority && set === 0} className="h-full w-auto max-w-none" />
            </div>
          ))}
        </div>
      ))}

      <div className="pf-dh-rider absolute">
        <div data-dh-rider className="h-full">
          <Image src={skater.src} alt="" width={skater.width} height={skater.height} sizes="(min-width: 768px) 32vw, 40vw" priority={priority} className="h-full w-auto max-w-none" />
        </div>
      </div>

      {invite ? (
        <span
          data-sign
          aria-hidden="true"
          className="absolute bottom-[3cqh] left-1/2 inline-flex min-h-10 -translate-x-1/2 items-center whitespace-nowrap rounded-pill bg-[#ffd400] px-5 text-[15px] font-bold text-[#1d2f66] transition-[scale] duration-normal ease-brand group-hover:scale-105"
        >
          Open the pack →
        </span>
      ) : null}
    </div>
  );
}
