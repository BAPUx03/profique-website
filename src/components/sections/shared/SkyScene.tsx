"use client";

import Image from "next/image";
import { useRef } from "react";
import { cut } from "@/content/art";
import { gsap, useGSAP } from "@/lib/gsap";
import { playInView } from "@/lib/play-in-view";

const logo = cut("sky-logo");
/** Four of the ideas that came before the final logo. */
const IDEAS = [cut("sky-mark-s"), cut("sky-mark-world"), cut("sky-mark-letter"), cut("sky-mark-visa")];
/** Where the plane ends and the name starts, as a share of the logo width. */
const PLANE = 0.2866;
const NAME = 0.3065;

/** Clouds: left, top and width in percent of the scene, and how far each one drifts. */
const CLOUDS = [
  [6, 16, 17, 26],
  [72, 9, 22, 40],
  [80, 74, 15, 22],
  [-4, 78, 24, 34],
];

/** One part of the final logo, in white. The file itself stays untouched. */
function LogoPart({ from, to, priority }: { from: number; to: number; priority: boolean }) {
  const share = to - from;
  return (
    <span className="relative block w-full overflow-hidden" style={{ aspectRatio: `${logo.width * share} / ${logo.height}` }}>
      <Image
        src={logo.src}
        alt=""
        width={logo.width}
        height={logo.height}
        sizes="(min-width: 768px) 90vw, 200vw"
        priority={priority}
        className="absolute top-0 h-full max-w-none brightness-0 invert"
        style={{ width: `${100 / share}%`, left: `${(-from / share) * 100}%` }}
      />
    </span>
  );
}

/**
 * Banner for Sky Choice International: the early ideas appear and make room, then the folded-map plane flies in,
 * lands beside the name and completes the logo. At the end it takes off again. Without motion it shows the finished logo.
 */
export function SkyScene({ label, priority = false, invite = false }: { label: string; priority?: boolean; invite?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const flight = gsap
          .timeline({ paused: true, repeat: -1 })
          .fromTo("[data-sky-idea]", { autoAlpha: 0, scale: 0.4, y: 30 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.6, ease: "back.out(1.8)", stagger: 0.16 }, 0.1)
          .fromTo("[data-sky-say='0']", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "brand" }, 0.3)
          .to("[data-sky-idea]", { autoAlpha: 0, scale: 0.7, y: -50, duration: 0.45, ease: "power2.in", stagger: 0.07 }, 2.5)
          .to("[data-sky-say='0']", { autoAlpha: 0, y: -12, duration: 0.3, ease: "power2.in" }, 2.6)
          .fromTo("[data-sky-plane]", { xPercent: -330, yPercent: 220, rotation: -14 }, { xPercent: 0, yPercent: 0, rotation: 0, duration: 1.8, ease: "power3.out" }, 2.8)
          .fromTo("[data-sky-name]", { clipPath: "inset(0% 100% 0% 0%)", opacity: 1 }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power2.inOut" }, 3.7)
          .fromTo("[data-sky-say='1']", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "brand" }, 4.5)
          .to("[data-sky-plane]", { yPercent: -7, rotation: -2, duration: 1.3, ease: "sine.inOut", yoyo: true, repeat: 3 }, 4.7)
          .to("[data-sky-plane]", { xPercent: 430, yPercent: -300, rotation: -10, duration: 1.3, ease: "power2.in" }, 10)
          .to("[data-sky-say='1']", { autoAlpha: 0, duration: 0.4 }, 10.5)
          .to("[data-sky-name]", { opacity: 0, duration: 0.5 }, 10.8);
        const sky = gsap.timeline({ paused: true }).to("[data-sky-route]", { strokeDashoffset: -48, duration: 4, ease: "none", repeat: -1 }, 0);
        gsap.utils.toArray<HTMLElement>("[data-sky-cloud]", root).forEach((cloud) => {
          sky.fromTo(cloud, { x: 0 }, { x: -Number(cloud.dataset.skyCloud), duration: 6, ease: "sine.inOut", yoyo: true, repeat: -1 }, 0);
        });
        return playInView(root, [flight, sky]);
      });
    },
    { scope: rootRef },
  );

  return (
    <div
      ref={rootRef}
      role="img"
      aria-label={label}
      data-sky
      className="absolute inset-0 overflow-hidden [container-type:size]"
      style={{ background: "linear-gradient(160deg, #0b2867 0%, #1746c4 55%, #3f7bff 100%)" }}
    >
      {CLOUDS.map(([left, top, width, drift]) => (
        <svg
          key={`${left}-${top}`}
          data-sky-cloud={drift}
          aria-hidden="true"
          viewBox="0 0 200 80"
          fill="#fff"
          className="absolute min-w-28 overflow-visible opacity-[0.14]"
          style={{ left: `${left}%`, top: `${top}%`, width: `${width}%` }}
        >
          <path d="M34 80a30 30 0 0 1-2-60 44 44 0 0 1 78-6 34 34 0 0 1 50 22 22 22 0 0 1 8 44Z" />
        </svg>
      ))}
      <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" className="absolute inset-0 size-full">
        <path data-sky-route d="M-4 96C20 99 60 98 80 91S98 76 104 60" stroke="#fff" strokeOpacity="0.28" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className={`pf-sky-logo absolute inset-x-0 top-0 ${invite ? "h-[90%]" : "h-full"}`}>
        <div data-sky-plane className="pf-sky-plane">
          <LogoPart from={0} to={PLANE} priority={priority} />
        </div>
        <div data-sky-name className="pf-sky-name">
          <LogoPart from={NAME} to={1} priority={priority} />
        </div>
      </div>
      <div aria-hidden="true" className={`pf-sky-ideas absolute inset-x-0 top-0 ${invite ? "h-[86%]" : "h-[94%]"}`}>
        {IDEAS.map((idea) => (
          <div key={idea.src} data-sky-idea className="invisible">
            <Image src={idea.src} alt="" width={idea.width} height={idea.height} sizes="(min-width: 768px) 16vw, 32vw" className="h-full w-full object-contain" />
          </div>
        ))}
      </div>
      {["Twelve ideas on the table.", "One of them took off."].map((line, index) => (
        <p
          key={line}
          data-sky-say={index}
          aria-hidden="true"
          className={`absolute inset-x-0 max-w-none text-center font-heading text-[clamp(17px,2.6cqw,34px)] font-bold tracking-[-0.02em] text-brand-white ${invite ? "bottom-[17cqh]" : "bottom-[12cqh]"} ${index === 0 ? "invisible" : ""}`}
        >
          {line}
        </p>
      ))}
      {invite ? (
        <span
          aria-hidden="true"
          className="absolute bottom-[4cqh] left-1/2 inline-flex min-h-10 -translate-x-1/2 items-center whitespace-nowrap rounded-pill bg-brand-white px-5 text-[15px] font-bold text-[#0b2867] transition-[scale] duration-normal ease-brand group-hover:scale-105"
        >
          See how the logo took off →
        </span>
      ) : null}
    </div>
  );
}
