"use client";

import { useRef, useState } from "react";
import { PfIcon } from "@/components/brand/PfIcon";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { PrShowcase } from "@/components/sections/shared/PrShowcase";
import { LoopingVideo } from "@/components/ui/LoopingVideo";
import { useModal } from "@/components/ui/useModal";
import { ROUND_BUTTON } from "@/components/ui/MediaDialog";
import { gsap, useGSAP } from "@/lib/gsap";
import { onIntroReady } from "@/lib/intro";

const FILM = "/work/films/profique-pr";

function PrFilm({ onClose }: { onClose: () => void }) {
  const ref = useModal();
  return (
    <dialog ref={ref} aria-label="Film: PR by PROFIQUE" onClose={onClose} onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()} className="media-dialog m-auto w-[min(420px,calc(100vw-32px))] overflow-visible bg-transparent text-brand-white">
      <div className="mb-3 flex items-center justify-between gap-4">
        <p className="font-semibold">PR by PROFIQUE</p>
        <button type="button" onClick={() => ref.current?.close()} aria-label="Close" className={ROUND_BUTTON}>
          ✕
        </button>
      </div>
      <video src={`${FILM}.mp4`} poster={`${FILM}.webp`} controls autoPlay playsInline className="h-[min(740px,calc(100dvh-110px))] w-full rounded-[24px] bg-brand-black object-contain" />
    </dialog>
  );
}

/**
 * Full-screen PR section. Two triangles come in from both sides and close the screen, the studio icon is drawn where they meet,
 * then they pull back and the PR work is behind them. It plays every time the section comes into view. Without motion the work is simply there.
 */
export function PrStage({ page = false }: { page?: boolean }) {
  const rootRef = useRef<HTMLElement>(null);
  const [film, setFilm] = useState(false);
  const Title = page ? "h1" : "h2";

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set("[data-pr-curtain]", { visibility: "visible" });
        const open = gsap
          .timeline({ paused: true, onComplete: () => void gsap.set("[data-pr-curtain]", { visibility: "hidden" }) })
          .fromTo("[data-pr-body]", { opacity: 0 }, { opacity: 0, duration: 0.01 }, 0)
          .fromTo("[data-pr-left]", { xPercent: -101 }, { xPercent: 0, duration: 0.75, ease: "power4.inOut" }, 0)
          .fromTo("[data-pr-right]", { xPercent: 101 }, { xPercent: 0, duration: 0.75, ease: "power4.inOut" }, 0)
          .fromTo("[data-pr-icon]", { scale: 0.5, opacity: 0, rotation: -20 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.6, ease: "back.out(1.8)" }, 0.6)
          .fromTo("[data-pr-icon] [data-icon-ring]", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" }, 0.65)
          .fromTo("[data-pr-letter]", { yPercent: 110 }, { yPercent: 0, duration: 0.55, ease: "brand", stagger: 0.08 }, 0.75)
          .to("[data-pr-icon]", { scale: 7, opacity: 0, duration: 0.7, ease: "power3.in" }, 1.75)
          .to("[data-pr-letter]", { yPercent: -110, duration: 0.4, ease: "power2.in", stagger: 0.05 }, 1.75)
          .set("[data-pr-body]", { opacity: 1 }, 2.1)
          .to("[data-pr-left]", { xPercent: -101, duration: 0.85, ease: "power4.inOut" }, 2.1)
          .to("[data-pr-right]", { xPercent: 101, duration: 0.85, ease: "power4.inOut" }, 2.1)
          .fromTo("[data-pr-rise]", { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "brand", stagger: 0.09 }, 2.45);
        let observer: IntersectionObserver | undefined;
        const unsubscribe = onIntroReady(() => {
          observer = new IntersectionObserver(
            ([entry]) => {
              if (entry.intersectionRect.height > window.innerHeight * 0.45) {
                if (open.progress() === 0) open.play();
              } else if (!entry.isIntersecting && open.progress() === 1) {
                gsap.set("[data-pr-curtain]", { visibility: "visible" });
                open.pause(0);
              }
            },
            { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1] },
          );
          observer.observe(root);
        });
        // Someone who jumps into the section with the keyboard must not wait for the opening.
        const skip = () => void open.progress(1);
        root.addEventListener("focusin", skip);
        return () => {
          unsubscribe();
          observer?.disconnect();
          root.removeEventListener("focusin", skip);
        };
      });
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} id="pr" data-pr-stage aria-labelledby="pr-title" className="relative min-h-svh overflow-clip bg-brand-black">
      <div data-pr-body className={`container relative py-[clamp(72px,9vw,128px)] ${page ? "pt-[clamp(120px,12vw,180px)]" : ""}`}>
        <div className="grid items-end gap-8 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-8">
            <Title id="pr-title" data-pr-rise className="text-[clamp(46px,9vw,136px)] leading-[0.94]">
              Good work deserves to be <span className="text-brand-lime">seen.</span>
            </Title>
            <p data-pr-rise className="mt-6 max-w-[54ch] text-lg leading-[1.6] text-brand-white/80">
              PR and marketing for public figures, companies and local businesses. We find the story, film it, write it in the language people speak and keep it in front of them week after week.
            </p>
          </div>
          <div data-pr-rise className="md:col-span-4">
            <button type="button" aria-haspopup="dialog" onClick={() => setFilm(true)} data-cursor="view" data-cursor-label="Play" className="group flex w-full cursor-pointer items-center gap-5 rounded-[24px] bg-brand-lime p-4 text-left text-brand-black" data-focus="dark">
              <span className="relative block aspect-[9/16] w-[38%] max-w-[150px] shrink-0 overflow-hidden rounded-[16px] bg-brand-black">
                <LoopingVideo src={`${FILM}-loop.mp4`} poster={`${FILM}.webp`} />
              </span>
              <span>
                <span className="block font-heading text-[clamp(24px,2.2vw,34px)] font-bold leading-[1.05] tracking-[-0.03em]">How we do PR, in 45 seconds.</span>
                <span className="mt-3 inline-block font-bold">
                  <span className="draw-underline">Play the film ▶</span>
                </span>
              </span>
            </button>
          </div>
        </div>
        <ol data-pr-rise className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-border pt-8 md:mt-16 md:grid-cols-4">
          {[
            ["Listen", "Meet the people. Find the issue that matters to them."],
            ["Film", "Shoot on the ground, where the work happens."],
            ["Tell", "Short reels and posts in plain, local words."],
            ["Repeat", "A steady rhythm, then a look at what worked."],
          ].map(([name, text]) => (
            <li key={name}>
              <p className="font-heading text-[clamp(24px,2.2vw,34px)] font-bold tracking-[-0.03em] text-brand-lime">{name}</p>
              <p className="mt-1 text-brand-white/80">{text}</p>
            </li>
          ))}
        </ol>
        <div data-pr-rise>
          <PrShowcase heading={page ? "h2" : "h3"} />
        </div>
        {page ? null : (
          <TransitionLink href="/pr" data-cursor="link" className="group mt-12 inline-block py-2 text-lg font-bold no-underline">
            <span className="draw-underline">More about our PR work →</span>
          </TransitionLink>
        )}
      </div>

      <div data-pr-curtain aria-hidden="true" className="pointer-events-none invisible absolute inset-0 z-10">
        <div className="sticky top-0 h-svh overflow-hidden">
          <div data-pr-left className="absolute inset-0 bg-brand-lime [clip-path:polygon(0_0,100.2%_0,0_100.2%)]" />
          <div data-pr-right className="absolute inset-0 bg-soft [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-[3svh]">
            <div data-pr-icon className="w-[min(46vw,38svh)]">
              <PfIcon className="block w-full" />
            </div>
            <div className="flex overflow-hidden font-heading text-[min(24vw,24svh)] font-extrabold leading-[0.9] tracking-[-0.06em] text-brand-black">
              <span data-pr-letter>P</span>
              <span data-pr-letter>R</span>
            </div>
          </div>
        </div>
      </div>
      {film ? <PrFilm onClose={() => setFilm(false)} /> : null}
    </section>
  );
}
