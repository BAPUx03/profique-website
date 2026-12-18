"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useLenis } from "@/components/motion/SmoothScroll";

export const ROUND_BUTTON =
  "grid size-12 cursor-pointer place-items-center rounded-full border border-brand-white text-xl transition-colors duration-fast hover:border-brand-lime hover:bg-brand-lime hover:text-brand-black disabled:pointer-events-none disabled:opacity-35";

interface MediaDialogProps {
  title: string;
  /** Names the arrows, e.g. "reel" gives "Next reel". */
  kind: string;
  wide?: boolean;
  footer?: ReactNode;
  children: ReactNode;
  onStep: (by: 1 | -1) => void;
  onClose: () => void;
}

/** Modal viewer shared by reels, films and posters. Arrow keys step, Escape or a click outside closes. */
export function MediaDialog({ title, kind, wide = false, footer, children, onStep, onClose }: MediaDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();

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
      aria-label={`${kind[0].toUpperCase()}${kind.slice(1)}: ${title}`}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      onKeyDown={(event) => {
        // A focused video uses the arrow keys itself, to seek.
        if (event.target instanceof HTMLVideoElement) return;
        if (event.key === "ArrowRight") onStep(1);
        if (event.key === "ArrowLeft") onStep(-1);
      }}
      className={`media-dialog m-auto overflow-visible bg-transparent text-brand-white ${
        wide ? "w-[min(1100px,calc(100vw-32px))]" : "w-[min(420px,calc(100vw-32px))]"
      }`}
    >
      <div className="mb-3 flex items-center justify-between gap-4">
        <p aria-live="polite" className="min-w-0 truncate font-semibold">
          {title}
        </p>
        <button type="button" onClick={() => ref.current?.close()} aria-label="Close" className={`${ROUND_BUTTON} shrink-0`}>
          ✕
        </button>
      </div>
      {children}
      <div className="mt-3 flex items-center justify-between">
        <button type="button" onClick={() => onStep(-1)} aria-label={`Previous ${kind}`} className={ROUND_BUTTON}>
          ←
        </button>
        {footer}
        <button type="button" onClick={() => onStep(1)} aria-label={`Next ${kind}`} className={ROUND_BUTTON}>
          →
        </button>
      </div>
    </dialog>
  );
}
