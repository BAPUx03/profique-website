"use client";

import Image from "next/image";
import { useRef } from "react";
import { InviteTag } from "@/components/sections/shared/InviteTag";
import type { WebShots } from "@/content/types";
import { gsap, useGSAP } from "@/lib/gsap";
import { playInView } from "@/lib/play-in-view";

/**
 * Banner for a website: the real page opens in a browser and a phone, and both scroll through it.
 * Without motion it shows the top of the page.
 */
export function WebScene({ web, label, priority = false, invite }: { web: WebShots; label: string; priority?: boolean; invite?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /** Percent of its own height a page can move before its end reaches the frame. */
        const travel = (name: string, share: number) => {
          const page = root.querySelector<HTMLElement>(`[data-web-page="${name}"]`);
          const frame = page?.parentElement;
          return page && frame ? -(1 - frame.clientHeight / page.clientHeight) * 100 * share : 0;
        };
        const show = gsap
          .timeline({ paused: true, repeat: -1 })
          .fromTo("[data-web-browser]", { yPercent: 70, rotationX: 38, opacity: 0 }, { yPercent: 0, rotationX: 0, opacity: 1, duration: 1.1, ease: "brand" }, 0)
          .fromTo("[data-web-phone]", { yPercent: 120, rotation: 14 }, { yPercent: 0, rotation: 0, duration: 1, ease: "back.out(1.3)" }, 0.5);
        for (let stop = 1; stop <= 3; stop++) {
          const at = 1.2 + stop * 1.5;
          show
            .to('[data-web-page="desktop"]', { yPercent: () => travel("desktop", stop / 3), duration: 1.1, ease: "power3.inOut" }, at)
            .to('[data-web-page="phone"]', { yPercent: () => travel("phone", stop / 3), duration: 1.1, ease: "power3.inOut" }, at + 0.18);
        }
        show
          .to("[data-web-page]", { yPercent: 0, duration: 1.2, ease: "power3.inOut" }, 7.8)
          .to("[data-web-browser]", { yPercent: 70, rotationX: 38, opacity: 0, duration: 0.6, ease: "power2.in" }, 9.8)
          .to("[data-web-phone]", { yPercent: 120, rotation: 14, duration: 0.6, ease: "power2.in" }, 9.7);
        return playInView(root, [show]);
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} role="img" aria-label={label} data-web className="absolute inset-0 overflow-hidden [container-type:size] [perspective:1400px]" style={{ background: web.background }}>
      <div className={`pf-web-browser absolute ${invite ? "pf-web-up" : ""}`}>
        <div data-web-browser className="overflow-hidden rounded-[2cqmin] bg-brand-white shadow-[0_4cqmin_8cqmin_rgba(0,0,0,0.4)]">
          <div className="flex h-[5cqmin] min-h-5 items-center gap-[1cqmin] bg-[#e9e9e6] px-[2cqmin]">
            {["#ff5f57", "#febc2e", "#28c840"].map((dot) => (
              <span key={dot} className="aspect-square h-[30%] rounded-full" style={{ background: dot }} />
            ))}
            <span className="ml-[1.5cqmin] truncate rounded-pill bg-brand-white px-[2.5cqmin] text-[max(10px,2.1cqmin)] font-semibold leading-[1.8] text-[#424242]">{web.address}</span>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image data-web-page="desktop" src={web.desktop} alt="" width={1200} height={3000} sizes="(min-width: 768px) 60vw, 88vw" priority={priority} className="absolute left-0 top-0 h-auto w-full" />
          </div>
        </div>
      </div>
      <div className={`pf-web-phone absolute ${invite ? "pf-web-phone-up" : ""}`}>
        <div data-web-phone className="relative aspect-[9/18.5] overflow-hidden rounded-[4.4cqmin] border-[1.1cqmin] border-[#0b0b0b] bg-brand-white shadow-[0_3cqmin_6cqmin_rgba(0,0,0,0.45)]">
          <Image data-web-page="phone" src={web.phone} alt="" width={468} height={2340} sizes="(min-width: 768px) 16vw, 32vw" className="absolute left-0 top-0 h-auto w-full" />
        </div>
      </div>
      {invite ? <InviteTag text={invite} /> : null}
    </div>
  );
}
