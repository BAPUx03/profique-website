"use client";

import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { useLenis } from "@/components/motion/SmoothScroll";
import { ContentImage } from "@/components/ui/ContentImage";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { reels, type Reel } from "@/content/reels";
import { gsap, useGSAP } from "@/lib/gsap";

const reelUrl = (reel: Reel) => `https://www.instagram.com/reel/${reel.id}/`;
const ROUND_BUTTON =
  "grid size-12 cursor-pointer place-items-center rounded-full border border-brand-white text-xl transition-colors duration-fast hover:border-brand-lime hover:bg-brand-lime hover:text-brand-black disabled:pointer-events-none disabled:opacity-35";

/** Plays silently while it is on screen. Only rendered when an original file exists. */
function LoopingVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void video.play().catch(() => undefined);
        else video.pause();
      },
      { threshold: 0.5 },
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);
  return (
    <video ref={ref} src={src} poster={poster} muted loop playsInline preload="none" className="absolute inset-0 h-full w-full object-cover" />
  );
}

function ReelCover({ reel }: { reel: Reel }) {
  const cover = `/reels/${reel.id}.jpg`;
  return (
    <span className="relative block aspect-[9/16] overflow-hidden rounded-[24px] bg-surface">
      <span className="absolute inset-0 transition-[scale] duration-reveal ease-brand group-hover:scale-[1.04]">
        {reel.video ? (
          <LoopingVideo src={reel.video} poster={cover} />
        ) : (
          <ContentImage src={cover} alt="" sizes="(min-width: 768px) 280px, 62vw" />
        )}
      </span>
      <span
        aria-hidden="true"
        className="absolute bottom-4 left-4 grid size-12 place-items-center rounded-full bg-brand-lime text-brand-black transition-[scale] duration-normal ease-brand group-hover:scale-110"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="currentColor">
          <path d={reel.instagramOnly ? "M7 5h12v12h-3V10.200L6.600 19.600 4.400 17.400 13.800 8H7Z" : "M8 5v14l11-7Z"} />
        </svg>
      </span>
    </span>
  );
}

function ReelCard({ reel, onOpen }: { reel: Reel; onOpen: () => void }) {
  const className = "group block w-full cursor-pointer text-left no-underline";
  const body = (
    <>
      <ReelCover reel={reel} />
      <span className="mt-4 block font-semibold leading-[1.35]">{reel.title}</span>
      <span className="block truncate text-[15px] text-muted">@{reel.handle}</span>
    </>
  );
  return reel.instagramOnly ? (
    <a href={reelUrl(reel)} target="_blank" rel="noopener noreferrer" draggable={false} data-cursor="view" data-cursor-label="Open" className={className}>
      {body}
      <span className="sr-only">Opens on Instagram in a new tab</span>
    </a>
  ) : (
    <button type="button" onClick={onOpen} data-cursor="view" data-cursor-label="Play" className={className}>
      <span className="sr-only">Play reel: </span>
      {body}
    </button>
  );
}

const playable = reels.filter((reel) => !reel.instagramOnly);

function ReelDialog({ reel, onChange, onClose }: { reel: Reel; onChange: (reel: Reel) => void; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();
  const index = playable.indexOf(reel);
  const step = (by: number) => onChange(playable[(index + by + playable.length) % playable.length]);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      lenis?.start();
      dialog?.close();
    };
  }, [lenis]);

  return (
    <dialog
      ref={ref}
      aria-label={`Reel: ${reel.title}`}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
      }}
      className="reel-dialog m-auto w-[min(420px,calc(100vw-32px))] overflow-visible bg-transparent text-brand-white"
    >
      <div className="mb-3 flex items-center justify-between gap-4">
        <p aria-live="polite" className="min-w-0 truncate font-semibold">
          {reel.title}
        </p>
        <button type="button" onClick={() => ref.current?.close()} aria-label="Close" className={`${ROUND_BUTTON} shrink-0`}>
          ✕
        </button>
      </div>
      <div className="h-[min(700px,calc(100dvh-170px))] overflow-hidden rounded-[24px] bg-surface">
        {reel.video ? (
          <video key={reel.id} src={reel.video} controls autoPlay playsInline className="h-full w-full bg-brand-black object-contain" />
        ) : (
          <iframe
            key={reel.id}
            src={`${reelUrl(reel)}embed/`}
            title={`${reel.title}, Instagram player`}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            className="h-full w-full border-0 bg-brand-white"
          />
        )}
      </div>
      <div className="mt-3 flex items-center justify-between">
        <button type="button" onClick={() => step(-1)} aria-label="Previous reel" className={ROUND_BUTTON}>
          ←
        </button>
        <a href={reelUrl(reel)} target="_blank" rel="noopener noreferrer" className="py-2 text-[15px] font-semibold">
          Watch on Instagram
        </a>
        <button type="button" onClick={() => step(1)} aria-label="Next reel" className={ROUND_BUTTON}>
          →
        </button>
      </div>
    </dialog>
  );
}

/** Horizontal reel showcase: swipe on touch, drag or arrows on desktop, player in a dialog. */
export function ReelShowcase({ index }: { index: string }) {
  const rootRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLUListElement>(null);
  const drag = useRef({ active: false, startX: 0, startLeft: 0, moved: false });
  const [open, setOpen] = useState<Reel | null>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-reel]", {
          x: 160,
          y: 80,
          rotate: 4,
          opacity: 0,
          duration: 1,
          ease: "brand",
          stagger: 0.07,
          scrollTrigger: { trigger: railRef.current, start: "top 80%", once: true },
        });
      });
    },
    { scope: rootRef },
  );

  const updateEdges = () => {
    const rail = railRef.current;
    if (!rail) return;
    const start = rail.scrollLeft < 8;
    const end = rail.scrollLeft > rail.scrollWidth - rail.clientWidth - 8;
    setEdge((old) => (old.start === start && old.end === end ? old : { start, end }));
  };

  const scrollByPage = (direction: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const left = gsap.utils.clamp(0, rail.scrollWidth - rail.clientWidth, rail.scrollLeft + direction * rail.clientWidth * 0.7);
    gsap.to(rail, { scrollLeft: left, duration: reduceMotion ? 0 : 0.9, ease: "brand", overwrite: true });
  };

  const onPointerDown = (event: PointerEvent<HTMLUListElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    gsap.killTweensOf(event.currentTarget);
    drag.current = { active: true, startX: event.clientX, startLeft: event.currentTarget.scrollLeft, moved: false };
  };
  const onPointerMove = (event: PointerEvent<HTMLUListElement>) => {
    const state = drag.current;
    if (!state.active) return;
    const distance = event.clientX - state.startX;
    if (!state.moved && Math.abs(distance) < 6) return;
    if (!state.moved) event.currentTarget.setPointerCapture(event.pointerId);
    state.moved = true;
    gsap.to(event.currentTarget, { scrollLeft: state.startLeft - distance * 1.3, duration: 0.5, ease: "power3.out", overwrite: true });
  };
  const endDrag = () => {
    drag.current.active = false;
  };
  // A drag that ends on a card must not also open it.
  const onClickCapture = (event: MouseEvent) => {
    if (!drag.current.moved) return;
    event.preventDefault();
    event.stopPropagation();
    drag.current.moved = false;
  };

  return (
    <section ref={rootRef} className="overflow-hidden py-[clamp(96px,14vw,200px)]">
      <div className="container">
        <SectionLabel index={index}>Reels</SectionLabel>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2>Stories that stop the scroll.</h2>
            <p className="mt-4 max-w-[48ch] text-brand-white/80">
              Short films for food, property, education and public life. Tap any one to watch it here.
            </p>
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={() => scrollByPage(-1)} disabled={edge.start} aria-label="Scroll reels back" data-cursor="link" className={ROUND_BUTTON}>
              ←
            </button>
            <button type="button" onClick={() => scrollByPage(1)} disabled={edge.end} aria-label="Scroll reels forward" data-cursor="link" className={ROUND_BUTTON}>
              →
            </button>
          </div>
        </div>
      </div>
      <ul
        ref={railRef}
        onScroll={updateEdges}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={onClickCapture}
        onDragStart={(event) => event.preventDefault()}
        className="mt-12 flex select-none gap-4 overflow-x-auto scroll-px-[max(var(--gutter),calc((100vw-var(--container))/2))] px-[max(var(--gutter),calc((100vw-var(--container))/2))] pb-4 [scrollbar-width:none] md:gap-6 [@media(pointer:coarse)]:snap-x [@media(pointer:coarse)]:snap-mandatory"
      >
        {reels.map((reel) => (
          <li key={reel.id} data-reel className="w-[62vw] max-w-[280px] shrink-0 snap-start md:w-[280px]">
            <ReelCard reel={reel} onOpen={() => setOpen(reel)} />
          </li>
        ))}
      </ul>
      {open ? <ReelDialog reel={open} onChange={setOpen} onClose={() => setOpen(null)} /> : null}
    </section>
  );
}
