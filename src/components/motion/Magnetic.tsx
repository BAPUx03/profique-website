"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const MAX_OFFSET = 10;

/** The child leans up to 10px toward the cursor and springs back. Fine pointers only. */
export function Magnetic({ children, className = "" }: { children: ReactNode; className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      const inner = innerRef.current;
      if (!root || !inner) return;
      const mm = gsap.matchMedia();
      mm.add("(pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const onMove = (event: PointerEvent) => {
          const box = root.getBoundingClientRect();
          gsap.to(inner, {
            x: ((event.clientX - box.left) / box.width - 0.5) * 2 * MAX_OFFSET,
            y: ((event.clientY - box.top) / box.height - 0.5) * 2 * MAX_OFFSET,
            duration: 0.4,
            ease: "power3.out",
            overwrite: true,
          });
        };
        const onLeave = () => {
          gsap.to(inner, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.4)", overwrite: true });
        };
        root.addEventListener("pointermove", onMove);
        root.addEventListener("pointerleave", onLeave);
        return () => {
          root.removeEventListener("pointermove", onMove);
          root.removeEventListener("pointerleave", onLeave);
        };
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className={`inline-block ${className}`}>
      <div ref={innerRef}>{children}</div>
    </div>
  );
}
