"use client";

import { useEffect, useRef } from "react";
import { useLenis } from "@/components/motion/SmoothScroll";

/** Opens the dialog it is attached to and locks the page behind it. Safe to nest: only the outer dialog unlocks the page. */
export function useModal() {
  const ref = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const dialog = ref.current;
    const root = document.documentElement;
    const alreadyLocked = root.style.overflow === "hidden";
    dialog?.showModal();
    if (!alreadyLocked) {
      lenis?.stop();
      root.style.overflow = "hidden";
    }
    return () => {
      if (!alreadyLocked) {
        root.style.overflow = "";
        lenis?.start();
      }
      dialog?.close();
    };
  }, [lenis]);

  return ref;
}
