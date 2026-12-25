"use client";

import Image from "next/image";
import { useRef } from "react";
import { cut } from "@/content/art";
import { MAP_LINES, PLANE_LINES } from "@/content/sky-lines";
import { gsap, useGSAP } from "@/lib/gsap";
import { playInView, whenNear } from "@/lib/play-in-view";

const logo = cut("sky-logo");
/** Where the plane ends and the name starts, as a share of the logo width. */
const PLANE = 0.2866;
const NAME = 0.3065;
const NAVY = "#0b2867";

/** Clouds: left, top and width in percent of the scene, and how far each one drifts. */
const CLOUDS = [
  [6, 16, 17, 26],
  [72, 9, 22, 40],
  [80, 74, 15, 22],
  [-4, 78, 24, 34],
];

/** What the studio did, step by step. */
const STEPS = ["First, a pencil line.", "Then the idea: a map that flies.", "Then the logo takes off."];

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
        sizes="(min-width: 768px) 60vw, 100vw"
        priority={priority}
        className="absolute top-0 h-full max-w-none brightness-0 invert"
        style={{ width: `${100 / share}%`, left: `${(-from / share) * 100}%` }}
      />
    </span>
  );
}

/**
 * Banner for Sky Choice International, told as the process: the plane is drawn with a pencil on paper, the map lands on its wing,
 * the sky opens, the name appears and the logo takes off. Without motion it shows the finished logo.
 */
export function SkyScene({ label, priority = false, invite = false }: { label: string; priority?: boolean; invite?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const build = () => {
        const pencil = root.querySelector<SVGGElement>("[data-sky-pencil]");
        const lines = gsap.utils.toArray<SVGPathElement>("[data-sky-line]", root);
        /** Keeps the tip of the pencil on the end of the line that is being drawn. */
        const follow = (line: SVGPathElement, share: number) => {
          const point = line.getPointAtLength(line.getTotalLength() * share);
          pencil?.setAttribute("transform", `translate(${point.x} ${point.y})`);
        };
        /** While it is drawn, the plane lies large in the middle of the paper. Later it moves to its place in the logo. */
        const desk = {
          x: (_: number, plane: HTMLElement) => root.clientWidth / 2 - plane.offsetLeft - plane.offsetWidth / 2,
          y: (_: number, plane: HTMLElement) => root.clientHeight * 0.43 - plane.offsetTop - plane.offsetHeight / 2,
          scale: (_: number, plane: HTMLElement) => Math.min((root.clientWidth * 0.66) / plane.offsetWidth, (root.clientHeight * 0.56) / plane.offsetHeight),
        };
        const flight = gsap
          .timeline({ paused: true, repeat: -1, repeatRefresh: true })
          .set("[data-sky-day]", { clipPath: "circle(0% at 50% 42%)" }, 0)
          .set("[data-sky-plane-art], [data-sky-name]", { opacity: 0 }, 0)
          .set("[data-sky-plane]", { xPercent: 0, yPercent: 0, rotation: 0, ...desk }, 0)
          .set("[data-sky-line]", { strokeDashoffset: 1, opacity: 1 }, 0)
          .set("[data-sky-ink]", { opacity: 0 }, 0)
          .fromTo("[data-sky-guide]", { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0)
          .fromTo("[data-sky-pencil]", { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0.1)
          .fromTo("[data-sky-say='0']", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: "brand" }, 0.1);
        let at = 0.3;
        lines.forEach((line, index) => {
          const isMap = index >= PLANE_LINES.length;
          const duration = isMap ? 0.65 : 0.8;
          if (index === PLANE_LINES.length) at += 0.3;
          const hand = { share: 0 };
          flight
            .to(line, { strokeDashoffset: 0, duration, ease: "sine.inOut" }, at)
            .fromTo(hand, { share: 0 }, { share: 1, duration, ease: "sine.inOut", onUpdate: () => follow(line, hand.share) }, at);
          at += duration;
        });
        const idea = 0.3 + PLANE_LINES.length * 0.8;
        flight
          .to("[data-sky-say='0']", { autoAlpha: 0, y: -12, duration: 0.25 }, idea)
          .fromTo("[data-sky-say='1']", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: "brand" }, idea + 0.25)
          .to("[data-sky-pencil]", { opacity: 0, duration: 0.2 }, at)
          // The drawing is inked
          .to("[data-sky-ink]", { opacity: 1, duration: 0.5, stagger: 0.12 }, at + 0.1)
          .to("[data-sky-guide]", { opacity: 0, duration: 0.4 }, at + 0.3)
          .to("[data-sky-say='1']", { autoAlpha: 0, y: -12, duration: 0.25 }, at + 1.1)
          // Paper turns into sky
          .to("[data-sky-day]", { clipPath: "circle(130% at 50% 42%)", duration: 1, ease: "power3.inOut" }, at + 1.2)
          .to("[data-sky-plane-art]", { opacity: 1, duration: 0.3 }, at + 1.45)
          .to("[data-sky-line], [data-sky-ink]", { opacity: 0, duration: 0.3 }, at + 1.45)
          .to("[data-sky-plane]", { x: 0, y: 0, scale: 1, duration: 0.9, ease: "power3.inOut" }, at + 1.5)
          .fromTo("[data-sky-name]", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration: 1, ease: "power2.inOut", immediateRender: false }, at + 1.9)
          .fromTo("[data-sky-say='2']", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "brand" }, at + 2.5)
          .to("[data-sky-plane]", { yPercent: -7, rotation: -2, duration: 1.1, ease: "sine.inOut", yoyo: true, repeat: 3 }, at + 2.7)
          .to("[data-sky-plane]", { xPercent: 430, yPercent: -300, rotation: -10, duration: 1.2, ease: "power2.in" }, at + 7.2)
          .to("[data-sky-say='2']", { autoAlpha: 0, duration: 0.4 }, at + 7.6)
          .to("[data-sky-name]", { opacity: 0, duration: 0.5 }, at + 7.9)
          .to("[data-sky-day]", { clipPath: "circle(0% at 50% 42%)", duration: 0.7, ease: "power3.inOut" }, at + 8.2);
        const sky = gsap.timeline({ paused: true }).to("[data-sky-route]", { strokeDashoffset: -48, duration: 4, ease: "none", repeat: -1 }, 0);
        gsap.utils.toArray<HTMLElement>("[data-sky-cloud]", root).forEach((cloud) => {
          sky.fromTo(cloud, { x: 0 }, { x: -Number(cloud.dataset.skyCloud), duration: 6, ease: "sine.inOut", yoyo: true, repeat: -1 }, 0);
        });
        return playInView(root, [flight, sky]);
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
      data-sky
      className="absolute inset-0 overflow-hidden [container-type:size]"
      style={{ background: "#f7f5ee" }}
    >
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(#1746c41f_1px,transparent_1px),linear-gradient(90deg,#1746c41f_1px,transparent_1px)] bg-[length:7cqmin_7cqmin]" />
      <div data-sky-day aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(160deg, #0b2867 0%, #1746c4 55%, #3f7bff 100%)" }}>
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
      </div>
      <div className={`pf-sky-logo absolute inset-x-0 top-0 ${invite ? "pf-sky-invite" : "h-full"}`}>
        <div data-sky-plane className="pf-sky-plane relative z-10">
          <div data-sky-plane-art>
            <LogoPart from={0} to={PLANE} priority={priority} />
          </div>
          <svg viewBox="0 0 900 524" aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
            <g data-sky-guide opacity="0" fill="none" stroke="#1746c4" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="9 9">
              <path d="M-40 560L940 12M-40 8L520 420M0 -30V560M893 -30V560" />
              <circle cx="450" cy="262" r="300" />
            </g>
            {PLANE_LINES.map((line) => (
              <path key={line} data-sky-ink d={line} fill={NAVY} opacity="0" />
            ))}
            {MAP_LINES.map((line) => (
              <path key={line} data-sky-ink d={line} fill="#f7f5ee" opacity="0" />
            ))}
            {[...PLANE_LINES, ...MAP_LINES].map((line, index) => (
              <path key={line} data-sky-line d={line} pathLength="1" strokeDasharray="1" fill="none" stroke="#33415f" strokeWidth={index < PLANE_LINES.length ? 6 : 4} strokeLinejoin="round" opacity="0" />
            ))}
            <g data-sky-pencil opacity="0">
              <g transform="rotate(38) scale(1.5)">
                <path d="M0 0L-13 -34H13Z" fill="#f3d9b1" />
                <path d="M0 0L-5 -13H5Z" fill="#1c2a4a" />
                <path d="M-13 -34H13V-190H-13Z" fill="#ffc21a" />
                <path d="M-4 -34H4V-190H-4Z" fill="#ffd95e" />
                <path d="M-13 -190H13V-206H-13Z" fill="#c9ced8" />
                <path d="M-13 -206H13V-222a13 8 0 0 0 -26 0Z" fill="#ff7c8f" />
              </g>
            </g>
          </svg>
        </div>
        <div data-sky-name className="pf-sky-name">
          <LogoPart from={NAME} to={1} priority={priority} />
        </div>
      </div>
      {STEPS.map((line, index) => (
        <p
          key={line}
          data-sky-say={index}
          aria-hidden="true"
          className={`absolute inset-x-0 max-w-none text-center font-heading text-[clamp(17px,2.6cqw,34px)] font-bold tracking-[-0.02em] ${index === 2 ? "text-brand-white" : "text-[#0b2867]"} ${invite ? "bottom-[17cqh]" : "bottom-[10cqh]"} ${index < 2 ? "invisible" : ""}`}
        >
          {line}
        </p>
      ))}
      {invite ? (
        <span
          data-sign
          aria-hidden="true"
          className="absolute bottom-[4cqh] left-1/2 inline-flex min-h-10 -translate-x-1/2 items-center whitespace-nowrap rounded-pill bg-brand-white px-5 text-[15px] font-bold text-[#0b2867] transition-[scale] duration-normal ease-brand group-hover:scale-105"
        >
          See how it was drawn →
        </span>
      ) : null}
    </div>
  );
}
