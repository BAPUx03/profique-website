"use client";

import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import art from "@/content/khakhra-art.json";
import { gsap, useGSAP } from "@/lib/gsap";
import { playInView, whenNear } from "@/lib/play-in-view";

type LayerName = keyof typeof art.layers;

/** One layer of the pack artwork, placed where it sits on the printed label. */
function Layer({ name, priority = false, className = "" }: { name: LayerName; priority?: boolean; className?: string }) {
  const [x, y, w, h, width, height] = art.layers[name];
  return (
    <div className={`absolute ${className}`} style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }}>
      <Image
        data-layer={name}
        src={`/work/khakhra/${name}.webp`}
        alt=""
        width={width}
        height={height}
        sizes={`(min-width: 768px) ${Math.ceil(w * 1.3)}vw, ${Math.ceil(w * 2.6)}vw`}
        priority={priority}
        className="h-full w-full max-w-none"
      />
    </div>
  );
}

const land: CSSProperties = {
  top: `${art.layers.land[1]}%`,
  height: `${art.layers.land[3]}%`,
  backgroundImage: "url(/work/khakhra/land.webp)",
  backgroundSize: "33.3334% 100%",
};

const disc: CSSProperties = {
  left: `${art.disc.cx - art.disc.d / 2}%`,
  top: `${art.disc.cy}%`,
  width: `${art.disc.d}%`,
  transform: `translateY(-50%) rotate(${art.disc.deg}deg) scaleY(${art.disc.sy})`,
};

interface KhakhraSceneProps {
  label: string;
  priority?: boolean;
  /** Adds a small "open" sign, for cards that open the gallery. */
  invite?: boolean;
}

/**
 * The "Khakhra on Repeat" pack artwork, taken apart into its layers and played like a record:
 * the khakhra spins, the bear nods, the faders move. Then it starts again.
 * Without motion it is simply the finished artwork.
 */
export function KhakhraScene({ label, priority = false, invite = false }: KhakhraSceneProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const build = () => {
        const layer = (name: string) => `[data-layer="${name}"]`;
        const spin = gsap.to("[data-spin]", { rotation: 360, duration: 7, ease: "none", repeat: -1, paused: true });

        const BEAT = 0.46;
        const loop = gsap.timeline({ paused: true, repeat: -1 });
        loop
          .fromTo("[data-record]", { xPercent: -60, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.9, ease: "power3.out" }, 0)
          .fromTo(layer("rings"), { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.6)" }, 0.45)
          .fromTo(layer("bear"), { scale: 0, rotation: 14, transformOrigin: "78% 88%" }, { scale: 1, rotation: 0, duration: 0.9, ease: "back.out(1.5)" }, 0.55)
          .fromTo(layer("ribbon"), { clipPath: "inset(-10% 100% -10% 0%)" }, { clipPath: "inset(-10% 0% -10% 0%)", duration: 0.9, ease: "power2.inOut" }, 0.95)
          .fromTo(layer("name"), { scale: 0.4, rotation: -10, opacity: 0, transformOrigin: "40% 70%" }, { scale: 1, rotation: 0, opacity: 1, duration: 0.8, ease: "back.out(1.9)" }, 1.05)
          .fromTo(layer("logo"), { scale: 0, rotation: -20 }, { scale: 1, rotation: 0, duration: 0.7, ease: "back.out(2)" }, 1.35)
          .fromTo("[data-tagline]", { clipPath: "inset(-5% 100% -5% 0%)" }, { clipPath: "inset(-5% 0% -5% 0%)", duration: 1, ease: "power2.inOut" }, 1.5)
          .fromTo([layer("knob1"), layer("knob2")], { x: 0, y: 0 }, { x: 0, y: 0, duration: 0.1 }, 1.9);

        // Sixteen beats: the bear nods, the name bumps, the faders ride up and down.
        loop.addLabel("beat", 2.3);
        loop
          .to(layer("bear"), { rotation: 1.6, scaleY: 0.985, duration: BEAT, ease: "sine.inOut", yoyo: true, repeat: 15 }, "beat")
          .to(layer("name"), { scale: 1.035, duration: BEAT, ease: "sine.inOut", yoyo: true, repeat: 15 }, "beat")
          .fromTo(layer("ticks"), { scale: 0.7, opacity: 0.35 }, { scale: 1.12, opacity: 1, duration: BEAT, ease: "sine.inOut", yoyo: true, repeat: 15 }, "beat")
          .to(layer("rings"), { scale: 1.03, duration: BEAT, ease: "sine.inOut", yoyo: true, repeat: 15 }, "beat")
          // Along the slanted tracks, in percent of the fader itself
          .to(layer("knob1"), { xPercent: 22, yPercent: -62, duration: BEAT * 2, ease: "sine.inOut", yoyo: true, repeat: 7 }, "beat")
          .to(layer("knob2"), { xPercent: -20, yPercent: 60, duration: BEAT * 2, ease: "sine.inOut", yoyo: true, repeat: 7 }, "beat+=0.2");

        loop
          .addLabel("out", `beat+=${BEAT * 16 + 0.4}`)
          .to([layer("logo"), layer("name"), layer("bear"), layer("rings")], { scale: 0, duration: 0.45, ease: "back.in(1.5)", stagger: 0.06 }, "out")
          .to([layer("ribbon"), "[data-tagline]"], { clipPath: "inset(-10% 0% -10% 100%)", duration: 0.5, ease: "power2.in" }, "out")
          .to("[data-record]", { xPercent: 60, opacity: 0, duration: 0.5, ease: "power2.in" }, "out+=0.15");

        return playInView(root, [loop, spin]);
      };
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => whenNear(root, build));
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} role={label ? "img" : undefined} aria-label={label || undefined} aria-hidden={label ? undefined : true} data-khakhra className="absolute inset-0 overflow-hidden bg-[#f67c37] [container-type:size]">
      <div className="pf-khakhra absolute aspect-[2000/747]">
        {/* The label wraps around a tub, so its landscape repeats without a seam. */}
        <div className="absolute -left-full w-[300%]" style={land} />
        <div className="absolute -left-full top-[99.5%] h-[200cqh] w-[300%] bg-[#460232]" />
        <Layer name="rings" />
        <Layer name="tracks" />
        <Layer name="knob1" />
        <Layer name="knob2" />
        <div data-record className="absolute inset-0">
          <Layer name="disc" priority={priority} />
          <div className="absolute aspect-square" style={disc}>
            <Image data-spin src="/work/khakhra/khakhra.webp" alt="" width={760} height={760} sizes="(min-width: 768px) 28vw, 40vw" priority={priority} className="h-full w-full" />
          </div>
        </div>
        <Layer name="ribbon" />
        <Layer name="bear" priority={priority} />
        <Layer name="ticks" />
        <Layer name="name" priority={priority} />
        <Layer name="logo" priority={priority} />
        <div data-tagline className="pf-khakhra-line absolute inset-0">
          <Layer name="line" />
        </div>
      </div>
      {invite ? (
        <span
          data-sign
          aria-hidden="true"
          className="pf-khakhra-invite absolute inline-flex min-h-10 items-center whitespace-nowrap rounded-pill bg-[#ffbc22] px-5 text-[15px] font-bold text-[#460232] transition-[scale] duration-normal ease-brand group-hover:scale-105"
        >
          Open the pantry →
        </span>
      ) : null}
    </div>
  );
}
