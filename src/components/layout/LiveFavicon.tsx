"use client";

import { useEffect } from "react";

const SIZE = 64;
const FRAMES = 20;
/** The two still pictures of the loop, lime and black, rest longer than the frames of the wipe between them. */
const REST_MS = 1050;
const STEP_MS = 70;

/**
 * Plays the studio favicon in the browser tab. Most browsers only show the first picture of an animated GIF there,
 * so the frames are set one by one. It stops in a hidden tab, and with reduced motion the still icon stays.
 */
export function LiveFavicon() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sheet = new Image();
    let frames: string[] = [];
    let frame = 0;
    let timer = 0;

    const tick = () => {
      document.querySelectorAll<HTMLLinkElement>('link[rel="icon"]').forEach((link) => (link.href = frames[frame]));
      const wait = frame % (FRAMES / 2) === 0 ? REST_MS : STEP_MS;
      frame = (frame + 1) % FRAMES;
      timer = window.setTimeout(tick, wait);
    };
    const start = () => {
      window.clearTimeout(timer);
      if (frames.length > 0 && !document.hidden) tick();
    };

    sheet.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = SIZE;
      const context = canvas.getContext("2d");
      if (!context) return;
      frames = Array.from({ length: FRAMES }, (_, index) => {
        context.drawImage(sheet, -index * SIZE, 0);
        return canvas.toDataURL("image/png");
      });
      start();
    };
    sheet.src = "/brand/favicon-frames.png";
    document.addEventListener("visibilitychange", start);
    return () => {
      sheet.onload = null;
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", start);
    };
  }, []);
  return null;
}
