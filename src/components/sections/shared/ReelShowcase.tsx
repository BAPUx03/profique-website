"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { ContentImage } from "@/components/ui/ContentImage";
import { LoopingVideo } from "@/components/ui/LoopingVideo";
import { MediaDialog, ROUND_BUTTON } from "@/components/ui/MediaDialog";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { reels, type Reel } from "@/content/reels";
import { gsap, useGSAP } from "@/lib/gsap";

const reelUrl = (reel: Reel) => `https://www.instagram.com/reel/${reel.id}/`;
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

function ReelCard({ reel, clone, onOpen }: { reel: Reel; clone: boolean; onOpen: () => void }) {
  const className = "group block w-full cursor-pointer text-left no-underline";
  const body = (
    <>
      <ReelCover reel={reel} />
      <span className="mt-4 block font-semibold leading-[1.35]">{reel.title}</span>
      <span className="block truncate text-[15px] text-muted">@{reel.handle}</span>
    </>
  );
  return reel.instagramOnly ? (
    <a href={reelUrl(reel)} tabIndex={clone ? -1 : undefined} target="_blank" rel="noopener noreferrer" draggable={false} data-cursor="view" data-cursor-label="Open" className={className}>
      {body}
      <span className="sr-only">Opens on Instagram in a new tab</span>
    </a>
  ) : (
    <button type="button" tabIndex={clone ? -1 : undefined} onClick={onOpen} data-cursor="view" data-cursor-label="Play" className={className}>
      <span className="sr-only">Play reel: </span>
      {body}
    </button>
  );
}

const playable = reels.filter((reel) => !reel.instagramOnly);

function ReelDialog({ reel, onChange, onClose }: { reel: Reel; onChange: (reel: Reel) => void; onClose: () => void }) {
  const index = playable.indexOf(reel);
  return (
    <MediaDialog
      title={reel.title}
      kind="reel"
      onStep={(by) => onChange(playable[(index + by + playable.length) % playable.length])}
      onClose={onClose}
      footer={
        <a href={reelUrl(reel)} target="_blank" rel="noopener noreferrer" className="py-2 text-[15px] font-semibold">
          Watch on Instagram
        </a>
      }
    >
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
    </MediaDialog>
  );
}

const STEP_EVERY_MS = 2600;
/** How long the rail waits after a swipe or drag before it moves by itself again. */
const REST_AFTER_TOUCH_MS = 2500;

/**
 * Endless reel carousel: moves on by one card at a time and never reaches an end.
 * The list is rendered twice, and the rail jumps back by one full list when the second copy starts.
 * It rests while a card is hovered, focused, dragged or open, while off screen, and with reduced motion.
 */
export function ReelShowcase({ index }: { index: string }) {
  const rootRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLUListElement>(null);
  const drag = useRef({ active: false, startX: 0, startLeft: 0, moved: false });
  const rest = useRef({ hovered: false, visible: false, until: 0 });
  const [open, setOpen] = useState<Reel | null>(null);
  const [playing, setPlaying] = useState(true);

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

  /** Distance between two cards, and the width of one full list. */
  const measure = (rail: HTMLUListElement) => {
    const first = rail.children[0] as HTMLElement;
    const loop = (rail.children[reels.length] as HTMLElement).offsetLeft - first.offsetLeft;
    return { pitch: loop / reels.length, loop };
  };

  const step = useCallback((direction: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    const { pitch, loop } = measure(rail);
    if (rail.scrollLeft >= loop - 2) rail.scrollLeft -= loop;
    if (direction === -1 && rail.scrollLeft < pitch / 2) rail.scrollLeft += loop;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = (Math.round(rail.scrollLeft / pitch) + direction) * pitch;
    gsap.to(rail, { scrollLeft: target, duration: reduceMotion ? 0 : 1.1, ease: "power2.inOut", overwrite: true });
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail || !playing || open) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => (rest.current.visible = entry.isIntersecting), { threshold: 0.4 });
    observer.observe(rail);
    const timer = setInterval(() => {
      const { hovered, visible, until } = rest.current;
      if (hovered || !visible || document.hidden || drag.current.active || performance.now() < until) return;
      if (rail.querySelector(":focus-visible")) return;
      step(1);
    }, STEP_EVERY_MS);
    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, [playing, open, step]);

  const restForTouch = () => {
    if (railRef.current) gsap.killTweensOf(railRef.current);
    rest.current.until = performance.now() + REST_AFTER_TOUCH_MS;
  };

  const onPointerDown = (event: PointerEvent<HTMLUListElement>) => {
    restForTouch();
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag.current = { active: true, startX: event.clientX, startLeft: event.currentTarget.scrollLeft, moved: false };
  };
  const onPointerMove = (event: PointerEvent<HTMLUListElement>) => {
    const state = drag.current;
    if (!state.active) return;
    const distance = event.clientX - state.startX;
    if (!state.moved && Math.abs(distance) < 6) return;
    if (!state.moved) {
      const rail = event.currentTarget;
      rail.setPointerCapture(event.pointerId);
      // Only a real drag may jump to the second copy for room. On a plain press the card would change under the pointer.
      const { pitch, loop } = measure(rail);
      if (rail.scrollLeft < pitch * 3) {
        rail.scrollLeft += loop;
        state.startLeft += loop;
      }
      state.moved = true;
    }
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
  const setHovered = (event: PointerEvent, hovered: boolean) => {
    if (event.pointerType === "mouse") rest.current.hovered = hovered;
  };

  return (
    <section ref={rootRef} className="overflow-hidden py-[clamp(72px,14vw,200px)]">
      <div className="container">
        <SectionLabel index={index}>Reels</SectionLabel>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <div>
            <SplitReveal as="h2" by="words" text="Stories that stop the scroll." />
            <p className="mt-4 max-w-[48ch] text-brand-white/80">
              Short films for food, property, education and public life. Tap any one to watch it here.
            </p>
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={() => step(-1)} aria-label="Previous reel card" data-cursor="link" className={ROUND_BUTTON}>
              ←
            </button>
            <button
              type="button"
              onClick={() => setPlaying((value) => !value)}
              aria-label={playing ? "Pause auto scroll" : "Start auto scroll"}
              data-cursor="link"
              className={`${ROUND_BUTTON} motion-reduce:hidden`}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="currentColor">
                <path d={playing ? "M7 5h3.500v14H7ZM13.500 5H17v14h-3.500Z" : "M8 5v14l11-7Z"} />
              </svg>
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next reel card" data-cursor="link" className={ROUND_BUTTON}>
              →
            </button>
          </div>
        </div>
      </div>
      <ul
        ref={railRef}
        onPointerEnter={(event) => setHovered(event, true)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={(event) => {
          endDrag();
          setHovered(event, false);
        }}
        onTouchMove={restForTouch}
        onWheel={restForTouch}
        onClickCapture={onClickCapture}
        onDragStart={(event) => event.preventDefault()}
        className="relative mt-12 flex select-none gap-4 overflow-x-auto px-[max(var(--gutter),calc((100%-var(--container))/2))] pb-4 [scrollbar-width:none] md:gap-6"
      >
        {[false, true].flatMap((clone) =>
          reels.map((reel) => (
            <li
              key={`${reel.id}${clone ? "-copy" : ""}`}
              data-reel={clone ? undefined : ""}
              aria-hidden={clone || undefined}
              className="w-[62vw] max-w-[280px] shrink-0 md:w-[280px]"
            >
              <ReelCard reel={reel} clone={clone} onOpen={() => setOpen(reel)} />
            </li>
          )),
        )}
      </ul>
      {open ? <ReelDialog reel={open} onChange={setOpen} onClose={() => setOpen(null)} /> : null}
    </section>
  );
}
