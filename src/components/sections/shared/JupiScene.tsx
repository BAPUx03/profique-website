"use client";

import { useId, useRef } from "react";
import mark from "@/content/jupi-mark.json";
import { gsap, useGSAP } from "@/lib/gsap";
import { playInView, whenNear } from "@/lib/play-in-view";

const MANGO = "#ffb52e";
const MULBERRY = "#551c46";
/** Middle of the mark and of the two figures, in the units of the logo. */
const CENTRE = "312 417";
/** Moves the mark to the middle of the picture before the name slides out. */
const TO_MIDDLE = 316;

/** The brand's own pattern: two eyes and a smile, again and again. */
function SmilePattern() {
  const id = useId();
  return (
    <svg aria-hidden="true" className="pf-drift absolute -inset-[240px] size-[calc(100%+480px)]">
      <pattern id={id} width="120" height="120" patternUnits="userSpaceOnUse">
        <g fill="#f6dfb4" stroke="#f6dfb4">
          <circle cx="36" cy="40" r="6" stroke="none" />
          <circle cx="84" cy="34" r="6" stroke="none" />
          <path d="M36 62c4 28 44 30 48-6" fill="none" strokeWidth="11" strokeLinecap="round" />
        </g>
      </pattern>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/**
 * Banner for Jupi Food that explains the logo by building it: two founders meet, share a smile,
 * and the name follows. Without motion it shows the finished logo.
 */
export function JupiScene({ label, tagline, invite = false }: { label: string; tagline: string; invite?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const clipId = useId();

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const build = () => {
        const loop = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 0.2 });
        const say = (index: number, at: number, until: number) => {
          loop
            .fromTo(`[data-say="${index}"]`, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "brand" }, at)
            .to(`[data-say="${index}"]`, { autoAlpha: 0, y: -14, duration: 0.3, ease: "power2.in" }, until);
        };
        loop
          .set("[data-whole]", { x: TO_MIDDLE }, 0)
          .set(["[data-mark]", "[data-word]", "[data-food]"], { autoAlpha: 0 }, 0)
          .fromTo("[data-founder='left']", { x: -560, autoAlpha: 1, scale: 1 }, { x: -60, duration: 1.2, ease: "power2.out" }, 0)
          .fromTo("[data-founder='right']", { x: 560, autoAlpha: 1, scale: 1 }, { x: 60, duration: 1.2, ease: "power2.out" }, 0.15)
          .fromTo("[data-founder]", { y: 0 }, { y: -26, duration: 0.2, ease: "sine.out", yoyo: true, repeat: 5 }, 0.1)
          // A small bow to each other, then they become one
          .to("[data-founder='left']", { rotation: 12, duration: 0.3, yoyo: true, repeat: 1, svgOrigin: "268 552" }, 1.7)
          .to("[data-founder='right']", { rotation: -12, duration: 0.3, yoyo: true, repeat: 1, svgOrigin: "356 552" }, 1.7)
          .to("[data-founder]", { x: 0, duration: 0.45, ease: "power3.in" }, 2.6)
          .set("[data-founder]", { autoAlpha: 0 }, 3.05)
          .set("[data-mark]", { autoAlpha: 1 }, 3.05)
          .fromTo("[data-body]", { scale: 0.62, svgOrigin: CENTRE }, { scale: 1, duration: 0.8, ease: "back.out(2.2)" }, 3.05)
          .fromTo("[data-eye]", { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.5, ease: "back.out(3)", stagger: 0.12 }, 3.4)
          .fromTo("[data-smile]", { scale: 0.1, opacity: 0, transformOrigin: "50% 30%" }, { scale: 1, opacity: 1, duration: 0.7, ease: "back.out(2)" }, 3.75)
          .to("[data-eye='1']", { scaleY: 0.12, duration: 0.11, yoyo: true, repeat: 1, transformOrigin: "50% 50%" }, 4.9)
          .to("[data-whole]", { x: 0, duration: 0.9, ease: "power3.inOut" }, 5.5)
          .set("[data-word]", { autoAlpha: 1 }, 5.7)
          .fromTo("[data-word] path", { x: -420 }, { x: 0, duration: 0.9, ease: "power3.out" }, 5.7)
          .fromTo("[data-food]", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "brand" }, 6.4)
          .to("[data-eye]", { scaleY: 0.12, duration: 0.1, yoyo: true, repeat: 1, transformOrigin: "50% 50%" }, 7.6)
          .to("[data-mark]", { rotation: -7, svgOrigin: CENTRE, duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 3 }, 8)
          .to("[data-whole]", { opacity: 0, duration: 0.4 }, 10.4)
          .set("[data-whole]", { opacity: 1, immediateRender: false }, 10.9);
        say(0, 0.5, 2.6);
        say(1, 3.7, 5.4);
        say(2, 6.4, 10.4);
        return playInView(root, [loop]);
      };
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => whenNear(root, build));
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} role={label ? "img" : undefined} aria-label={label || undefined} aria-hidden={label ? undefined : true} data-jupi className="absolute inset-0 overflow-hidden [container-type:size]" style={{ background: "#fff0d2", color: MULBERRY }}>
      <SmilePattern />
      <svg aria-hidden="true" viewBox="120 190 1016 540" className={`absolute inset-x-0 top-0 w-full ${invite ? "h-[88%]" : "h-full"}`}>
        <clipPath id={clipId}>
          <rect x="452" y="200" width="700" height="420" />
        </clipPath>
        <g data-whole>
          <g fill={MANGO}>
            <g data-founder="left" className="invisible">
              <circle cx="268" cy="345" r="36" />
              <rect x="232" y="396" width="72" height="156" rx="36" />
            </g>
            <g data-founder="right" className="invisible">
              <circle cx="356" cy="305" r="36" />
              <rect x="320" y="356" width="72" height="196" rx="36" />
            </g>
          </g>
          <g data-mark>
            <path data-body d={mark.mark} fill={MANGO} />
            {mark.eyes.map((eye, index) => (
              <path key={index} data-eye={index} d={eye} fill={MULBERRY} />
            ))}
            <path data-smile d={mark.smile} fill={MULBERRY} />
          </g>
          <g data-word clipPath={`url(#${clipId})`}>
            <path d={mark.word} fill={MULBERRY} fillRule="evenodd" />
          </g>
          <path data-food d={mark.food} fill={MULBERRY} fillRule="evenodd" />
        </g>
        <g className="font-heading font-bold" fill={MULBERRY} textAnchor="middle" fontSize="54" letterSpacing="-1.5">
          {["Two founders.", "One shared smile.", tagline].map((line, index) => (
            <text key={line} data-say={index} x="628" y="672" className={index === 2 ? "" : "invisible"}>
              {line}
            </text>
          ))}
        </g>
      </svg>
      {invite ? (
        <span
          data-sign
          aria-hidden="true"
          className="absolute bottom-[4cqh] left-1/2 inline-flex min-h-10 -translate-x-1/2 items-center whitespace-nowrap rounded-pill px-5 text-[15px] font-bold transition-[scale] duration-normal ease-brand group-hover:scale-105"
          style={{ background: MULBERRY, color: "#fff0d2" }}
        >
          Meet the founders’ smile →
        </span>
      ) : null}
    </div>
  );
}
