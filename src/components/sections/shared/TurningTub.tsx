"use client";

import { useEffect, useRef } from "react";
import { drawTub } from "@/lib/draw-tub";

/** Where the front of the pack sits on the label, as a share of its width. */
const FRONT = 0.385;
const SECONDS_PER_TURN = 12;

/** The flat label wrapped around a tub that keeps turning while it is on screen. Without motion it shows the front. */
export function TurningTub({ label, alt, className = "" }: { label: string; alt: string; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const image = new window.Image();
    let source: HTMLCanvasElement | null = null;
    let frame = 0;
    let visible = false;
    let turn = FRONT;
    let last = 0;

    const tick = (now: number) => {
      // Slows down while the front is facing you
      const away = Math.abs((((turn - FRONT) % 1) + 1) % 1 - 0.5) * 2;
      turn += (Math.min(now - last, 60) / 1000 / SECONDS_PER_TURN) * (1.5 - away);
      last = now;
      if (source) drawTub(ctx, source, turn);
      frame = requestAnimationFrame(tick);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      if (!source || !visible || still) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !image.src) image.src = label;
      update();
    });
    image.onload = () => {
      // A smaller copy keeps every frame cheap
      source = document.createElement("canvas");
      source.width = 1500;
      source.height = Math.round((1500 * image.naturalHeight) / image.naturalWidth);
      source.getContext("2d")?.drawImage(image, 0, 0, source.width, source.height);
      drawTub(ctx, source, turn);
      canvas.dataset.ready = "true";
      update();
    };
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      image.onload = null;
    };
  }, [label]);

  return <canvas ref={canvasRef} data-tub role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true} width={720} height={880} className={className} />;
}
