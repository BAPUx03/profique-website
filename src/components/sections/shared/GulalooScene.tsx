"use client";

import Image from "next/image";
import { useRef } from "react";
import { InviteTag } from "@/components/sections/shared/InviteTag";
import { cut } from "@/content/art";
import { GULALOO_BOX, GULALOO_LETTERS } from "@/content/gulaloo-letters";
import { gsap, useGSAP } from "@/lib/gsap";
import { playInView, whenNear } from "@/lib/play-in-view";

const group = cut("gulaloo-group");
const COLOURS = ["#e01b6a", "#ff5fa2", "#ffffff", "#ff8a1f", "#3d7bff"];
/** Thrown colour: where each puff lands (percent of the stage) and how big it gets (percent of the short side). */
const PUFFS = Array.from({ length: 26 }, (_, index) => {
  const angle = index * 2.4;
  const reach = 12 + ((index * 37) % 40);
  return { x: 50 + Math.cos(angle) * reach * 1.25, y: 46 + Math.sin(angle) * reach, size: 3 + ((index * 7) % 9), colour: COLOURS[index % COLOURS.length] };
});

/**
 * Banner for Gulaloo: the name starts as a pencil drawing on paper, a handful of colour hits it,
 * the letters bounce like a laugh and the friends jump in. Without motion it shows the finished picture.
 */
export function GulalooScene({ label, invite }: { label: string; invite?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const build = () => {
        const show = gsap
          .timeline({ paused: true, repeat: -1 })
          .set("[data-gu-paper]", { autoAlpha: 1 }, 0)
          .fromTo("[data-gu-line]", { strokeDashoffset: 1, strokeOpacity: 1 }, { strokeDashoffset: 0, strokeOpacity: 1, duration: 1.5, ease: "power1.inOut", stagger: 0.12 }, 0.1)
          .fromTo("[data-gu-fill]", { opacity: 0 }, { opacity: 0, duration: 0.01 }, 0)
          .fromTo("[data-gu-friends]", { yPercent: 130 }, { yPercent: 130, duration: 0.01 }, 0)
          .fromTo("[data-gu-say]", { autoAlpha: 0 }, { autoAlpha: 0, duration: 0.01 }, 0)
          // The colour hits the paper
          .fromTo("[data-gu-puff]", { scale: 0, opacity: 1, x: 0, y: 0 }, { scale: 1, duration: 0.5, ease: "back.out(1.6)", stagger: { each: 0.014, from: "random" } }, 2.4)
          .fromTo("[data-gu-colour]", { clipPath: "circle(0% at 50% 44%)" }, { clipPath: "circle(120% at 50% 44%)", duration: 0.8, ease: "power3.inOut" }, 2.45)
          .to("[data-gu-fill]", { opacity: 1, duration: 0.15 }, 2.65)
          .to("[data-gu-line]", { strokeOpacity: 0, duration: 0.3 }, 2.65)
          .to("[data-gu-puff]", { y: () => gsap.utils.random(30, 120), scale: 1.7, opacity: 0, duration: 1.5, ease: "power1.out", stagger: { each: 0.02, from: "random" } }, 3)
          // Every letter is one "ha"
          .fromTo("[data-gu-letter]", { y: 0, scaleY: 1, transformOrigin: "50% 100%" }, { y: -46, scaleY: 1.08, duration: 0.24, ease: "power2.out", yoyo: true, repeat: 1, stagger: 0.07 }, 2.75)
          .to("[data-gu-friends]", { yPercent: 0, duration: 0.8, ease: "back.out(1.4)" }, 3.1)
          .to("[data-gu-say]", { autoAlpha: 1, duration: 0.4 }, 3.7)
          .to("[data-gu-letter]", { y: -32, duration: 0.22, ease: "power2.out", yoyo: true, repeat: 1, stagger: 0.07 }, 4.6)
          .to("[data-gu-friends]", { yPercent: -5, duration: 0.24, ease: "power2.out", yoyo: true, repeat: 5 }, 4.6)
          .to("[data-gu-letter]", { y: -32, duration: 0.22, ease: "power2.out", yoyo: true, repeat: 1, stagger: 0.07 }, 6.4)
          .to("[data-gu-colour], [data-gu-friends], [data-gu-fill], [data-gu-say]", { opacity: 0, duration: 0.5 }, 8.2);
        return playInView(root, [show]);
      };
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => whenNear(root, build));
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} role={label ? "img" : undefined} aria-label={label || undefined} aria-hidden={label ? undefined : true} data-gulaloo className="absolute inset-0 overflow-hidden bg-[#fbf9f4] [container-type:size]">
      <div data-gu-paper className="absolute inset-0 bg-[linear-gradient(#0b0b0b0d_1px,transparent_1px),linear-gradient(90deg,#0b0b0b0d_1px,transparent_1px)] bg-[length:6cqmin_6cqmin]" />
      <div data-gu-colour className="absolute inset-0 bg-[#fecd3f]" />
      {PUFFS.map((puff) => (
        <span
          key={`${puff.x}-${puff.y}`}
          data-gu-puff
          className="absolute aspect-square rounded-full opacity-0"
          style={{ left: `${puff.x}%`, top: `${puff.y}%`, width: `${puff.size * 2}cqmin`, margin: `${-puff.size}cqmin`, background: `radial-gradient(circle, ${puff.colour} 35%, transparent 72%)` }}
        />
      ))}
      <svg viewBox={`0 0 ${GULALOO_BOX.width} ${GULALOO_BOX.height}`} aria-hidden="true" className="pf-gu-name absolute overflow-visible">
        {GULALOO_LETTERS.map((path) => (
          <g key={path.slice(0, 20)} data-gu-letter>
            <path data-gu-fill d={path} fill="#e01b6a" fillRule="evenodd" />
            <path data-gu-line className="pf-gu-line" d={path} pathLength="1" strokeDasharray="1" fill="none" stroke="#4a4a4a" strokeWidth="3.5" />
          </g>
        ))}
      </svg>
      <div data-gu-say className={`pf-gu-say absolute font-heading text-[clamp(20px,4.4cqw,58px)] font-bold tracking-[-0.03em] text-[#1b3fb5] ${invite ? "pf-gu-say-up" : ""}`}>
        Khul ke khilo.
      </div>
      <div className={`pf-gu-friends absolute ${invite ? "pf-gu-friends-up" : ""}`}>
        <div data-gu-friends>
          <Image src={group.src} alt="" width={group.width} height={group.height} sizes="(min-width: 768px) 36vw, 48vw" className="h-auto w-full" />
        </div>
      </div>
      {invite ? <InviteTag text={invite} className="bg-[#1b3fb5] text-brand-white" /> : null}
    </div>
  );
}
