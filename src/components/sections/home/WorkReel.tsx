"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { PfIcon } from "@/components/brand/PfIcon";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { workReel } from "@/content/work-reel";
import { gsap, useGSAP } from "@/lib/gsap";
import { playInView } from "@/lib/play-in-view";

/** Seconds for one kind of work. */
const SHOT = 3.6;

/** Where the eight pieces rest around the word: centre x, y in percent and the turn. First wide screens, then phones. */
const PLACES = [
  [14, 30, -8, 21, 15, -8],
  [33, 20, 5, 51, 14, 4],
  [66, 20, -5, 79, 16, 7],
  [86, 30, 8, 25, 30, 5],
  [86, 72, -6, 75, 30, -6],
  [66, 80, 6, 21, 71, 8],
  [34, 80, -4, 50, 84, -4],
  [13, 73, 7, 79, 72, -7],
];

/**
 * All the work in one moving picture. The icon throws out the pieces of one kind of work, they settle round the word,
 * then they fly back in and the next kind comes out. Without motion the first kind is shown, and the links work either way.
 */
export function WorkReel() {
  const rootRef = useRef<HTMLElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const stage = root.querySelector<HTMLElement>("[data-reel-stage]");
        if (!stage) return;
        const shots = gsap.utils.toArray<HTMLElement>("[data-shot]", root);
        const show = gsap.timeline({ paused: true, repeat: -1 });
        /** Way from the resting place back to the middle of the stage. */
        const home = (axis: "x" | "y") => (_: number, piece: HTMLElement) => {
          const box = piece.parentElement as HTMLElement;
          return axis === "x" ? stage.clientWidth / 2 - box.offsetLeft : stage.clientHeight / 2 - box.offsetTop;
        };
        shots.forEach((shot, index) => {
          const at = index * SHOT;
          const pieces = shot.querySelectorAll("[data-piece]");
          const letters = shot.querySelectorAll("[data-letter]");
          show
            .call(() => setActive(index), [], at + 0.01)
            .set(shots, { autoAlpha: (place: number) => (place === index ? 1 : 0) }, at)
            .fromTo("[data-reel-icon]", { scale: 1, rotation: 0 }, { scale: 1.25, rotation: 12, duration: 0.18, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, at)
            .to("[data-reel-icon]", { scale: 0, rotation: 180, duration: 0.4, ease: "back.in(1.6)" }, at + 0.36)
            .fromTo(pieces, { x: home("x"), y: home("y"), scale: 0, rotation: () => gsap.utils.random(-200, 200) }, { x: 0, y: 0, scale: 1, rotation: 0, duration: 1, ease: "back.out(1.25)", stagger: 0.045 }, at + 0.25)
            .fromTo(letters, { yPercent: 115 }, { yPercent: 0, duration: 0.6, ease: "brand", stagger: 0.03 }, at + 0.6)
            .fromTo(shot.querySelector("[data-note]"), { opacity: 0 }, { opacity: 1, duration: 0.4 }, at + 0.95)
            .to(pieces, { y: (place: number) => (place % 2 ? 12 : -12), duration: 1.3, ease: "sine.inOut", stagger: 0.02 }, at + 1.45)
            .to(letters, { yPercent: -115, duration: 0.35, ease: "power2.in", stagger: 0.015 }, at + SHOT - 0.6)
            .to(shot.querySelector("[data-note]"), { opacity: 0, duration: 0.25 }, at + SHOT - 0.6)
            .to(pieces, { x: home("x"), y: home("y"), scale: 0, rotation: () => gsap.utils.random(-160, 160), duration: 0.5, ease: "power3.in", stagger: 0.02 }, at + SHOT - 0.62)
            .to("[data-reel-icon]", { scale: 1, rotation: 360, duration: 0.3, ease: "back.out(2)" }, at + SHOT - 0.2)
            .set("[data-reel-icon]", { rotation: 0 }, at + SHOT - 0.01);
        });
        timeline.current = show;
        // The icon stands alone until the first pieces have loaded, so nothing empty ever flies out.
        gsap.set("[data-reel-icon]", { scale: 1 });
        let inView = false;
        let ready = false;
        let giveUp: ReturnType<typeof setTimeout> | undefined;
        const begin = () => {
          ready = true;
          clearTimeout(giveUp);
          if (inView) show.play();
        };
        const pictures = [...shots[0].querySelectorAll("img")];
        const check = () => {
          if (!ready && pictures.every((picture) => picture.complete)) begin();
        };
        pictures.forEach((picture) => ["load", "error"].forEach((type) => picture.addEventListener(type, check)));
        check();
        const stop = playInView(root, [
          {
            play: () => {
              inView = true;
              if (ready) show.play();
              else giveUp ??= setTimeout(begin, 5000);
            },
            pause: () => {
              inView = false;
              show.pause();
            },
          },
        ]);
        let width = stage.clientWidth;
        // Phones change the height while the address bar moves, so only a new width counts.
        const resize = new ResizeObserver(() => {
          if (stage.clientWidth === width) return;
          width = stage.clientWidth;
          show.invalidate();
        });
        resize.observe(stage);
        return () => {
          stop();
          clearTimeout(giveUp);
          pictures.forEach((picture) => ["load", "error"].forEach((type) => picture.removeEventListener(type, check)));
          resize.disconnect();
          timeline.current = null;
        };
      });
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} data-work-reel aria-labelledby="reel-title" className="py-[clamp(48px,7vw,96px)]">
      <h2 id="reel-title" className="sr-only">
        Our work in short
      </h2>
      <div data-reel-stage className="relative h-[min(78svh,760px)] min-h-[520px] overflow-hidden md:h-[min(92svh,900px)]">
        <div aria-hidden="true" className="pf-rings absolute left-1/2 top-1/2 -ml-[90vmax] -mt-[90vmax] size-[180vmax] rounded-full text-brand-lime opacity-[0.07]" />
        {workReel.map((shot, index) => (
          <div key={shot.word} data-shot={shot.word} aria-hidden="true" className={`absolute inset-0 ${index ? "invisible" : ""}`}>
            {shot.pieces.map((piece, place) => {
              const [x, y, turn, mx, my, mturn] = PLACES[place];
              return (
                <div
                  key={piece.src}
                  className="pf-reel-place absolute"
                  style={{ "--x": `${x}%`, "--y": `${y}%`, "--turn": `${turn}deg`, "--mx": `${mx}%`, "--my": `${my}%`, "--mturn": `${mturn}deg`, "--size": shot.size, "--ratio": piece.width / piece.height } as CSSProperties}
                >
                  <div data-piece>
                    <Image
                      src={piece.src}
                      alt=""
                      width={piece.width}
                      height={piece.height}
                      sizes="(min-width: 768px) 20vw, 34vw"
                      className={`pf-reel-piece h-auto ${shot.framed ? "rounded-[clamp(8px,1vw,16px)] shadow-[0_18px_40px_rgba(0,0,0,0.5)]" : "drop-shadow-[0_18px_22px_rgba(0,0,0,0.45)]"} ${shot.paper ? "bg-brand-white p-[8%]" : ""}`}
                    />
                  </div>
                </div>
              );
            })}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="overflow-hidden px-[0.05em] pb-[0.14em] font-heading text-[clamp(60px,13.5vw,210px)] font-extrabold leading-[0.95] tracking-[-0.055em]">
                {[...shot.word].map((letter, place) => (
                  <span key={place} data-letter className="inline-block">
                    {letter}
                  </span>
                ))}
              </span>
              <span data-note className="max-w-[30ch] text-balance px-6 text-[clamp(16px,1.5vw,22px)] font-semibold text-brand-lime">
                {shot.note}
              </span>
            </div>
          </div>
        ))}
        <div data-reel-icon aria-hidden="true" className="absolute left-1/2 top-1/2 -ml-[min(15vw,75px)] -mt-[min(14vw,70px)] w-[min(30vw,150px)] scale-0">
          <PfIcon ring="#ffffff" className="block w-full" />
        </div>
      </div>
      <ul aria-label="Kinds of work" className="container mt-4 flex flex-wrap justify-center gap-2 md:gap-3">
        {workReel.map((shot, index) => (
          <li key={shot.word}>
            <TransitionLink
              href={shot.href}
              data-cursor="link"
              onMouseEnter={() => timeline.current?.time(index * SHOT)}
              className={`inline-flex min-h-11 items-center rounded-pill border px-5 font-semibold no-underline transition-colors duration-normal ${
                active === index ? "border-brand-lime bg-brand-lime text-brand-black" : "border-border hover:border-brand-white"
              }`}
            >
              {shot.word}
            </TransitionLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
