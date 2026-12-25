"use client";

import Image from "next/image";
import { useRef } from "react";
import { InviteTag } from "@/components/sections/shared/InviteTag";
import type { WebShots } from "@/content/types";
import { gsap, useGSAP } from "@/lib/gsap";
import { playInView, whenNear } from "@/lib/play-in-view";

/**
 * `small` is for cards that share a row.
 * Banner for a website: the real page opens in a browser and a phone, and both scroll through it.
 * With an app, its icon lands first and the phone swipes through the app, one screen at a time.
 * Without motion it shows the top of the page.
 */
export function WebScene({ web, label, priority = false, invite, small = false }: { web: WebShots; label: string; priority?: boolean; invite?: string; small?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const build = () => {
        /** Percent of its own height a page can move before its end reaches the frame. */
        const travel = (name: string, share: number) => {
          const page = root.querySelector<HTMLElement>(`[data-web-page="${name}"]`);
          const frame = page?.parentElement;
          return page && frame ? -(1 - frame.clientHeight / page.clientHeight) * 100 * share : 0;
        };
        const swipe = web.app ? "expo.inOut" : "power3.inOut";
        const show = gsap.timeline({ paused: true, repeat: -1 });
        if (web.app) {
          /** Way from the icon's resting place to the middle of the banner. */
          const middle = (axis: "x" | "y") => (_: number, icon: HTMLElement) => {
            const box = icon.parentElement as HTMLElement;
            return axis === "x" ? root.clientWidth / 2 - box.offsetLeft - box.offsetWidth / 2 : root.clientHeight / 2 - box.offsetTop - box.offsetHeight / 2;
          };
          show
            .fromTo("[data-web-icon]", { x: middle("x"), y: middle("y"), scale: 0, rotation: -24 }, { scale: 2.4, rotation: 0, duration: 0.7, ease: "back.out(1.8)" }, 0)
            .to("[data-web-icon]", { x: 0, y: 0, scale: 1, duration: 0.8, ease: "power3.inOut" }, 0.95)
            .to("[data-web-icon]", { scale: 0, duration: 0.4, ease: "back.in(1.6)" }, 11);
        }
        const start = web.app ? 1.1 : 0;
        show
          .fromTo("[data-web-browser]", { yPercent: 70, rotationX: 38, opacity: 0 }, { yPercent: 0, rotationX: 0, opacity: 1, duration: 1.1, ease: "brand" }, start)
          .fromTo("[data-web-phone]", { yPercent: 120, rotation: 14 }, { yPercent: 0, rotation: 0, duration: 1, ease: "back.out(1.3)" }, start + 0.5);
        for (let stop = 1; stop <= 3; stop++) {
          const at = start + 1.2 + stop * 1.5;
          show
            .to('[data-web-page="desktop"]', { yPercent: () => travel("desktop", stop / 3), duration: 1.1, ease: "power3.inOut" }, at)
            .to('[data-web-page="phone"]', { yPercent: () => travel("phone", stop / 3), duration: 1.1, ease: swipe }, at + 0.18);
        }
        show
          .to("[data-web-page]", { yPercent: 0, duration: 1.2, ease: "power3.inOut" }, start + 7.8)
          .to("[data-web-browser]", { yPercent: 70, rotationX: 38, opacity: 0, duration: 0.6, ease: "power2.in" }, start + 9.8)
          .to("[data-web-phone]", { yPercent: 120, rotation: 14, duration: 0.6, ease: "power2.in" }, start + 9.7);
        return playInView(root, [show]);
      };
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => whenNear(root, build));
    },
    { scope: rootRef, dependencies: [web] },
  );

  return (
    <div ref={rootRef} role={label ? "img" : undefined} aria-label={label || undefined} aria-hidden={label ? undefined : true} data-web className="absolute inset-0 overflow-hidden [container-type:size] [perspective:1400px]" style={{ background: web.background }}>
      <div className={`pf-web-browser absolute ${invite ? "pf-web-up" : ""}`}>
        <div data-web-browser className="overflow-hidden rounded-[2cqmin] bg-brand-white shadow-[0_4cqmin_8cqmin_rgba(0,0,0,0.4)]">
          <div className="flex h-[5cqmin] min-h-5 items-center gap-[1cqmin] bg-[#e9e9e6] px-[2cqmin]">
            {["#ff5f57", "#febc2e", "#28c840"].map((dot) => (
              <span key={dot} className="aspect-square h-[30%] rounded-full" style={{ background: dot }} />
            ))}
            <span className="ml-[1.5cqmin] truncate rounded-pill bg-brand-white px-[2.5cqmin] text-[max(10px,2.1cqmin)] font-semibold leading-[1.8] text-[#424242]">{web.address}</span>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image data-web-page="desktop" src={web.desktop} alt="" width={1200} height={3000} sizes={`(min-width: 768px) ${small ? 36 : 60}vw, 60vw`} priority={priority} className="absolute left-0 top-0 h-auto w-full" />
          </div>
        </div>
      </div>
      <div className={`pf-web-phone absolute ${invite ? "pf-web-phone-up" : ""} ${web.app ? "pf-web-app" : ""}`}>
        <div data-web-phone className={`relative overflow-hidden rounded-[4.4cqmin] border-[1.1cqmin] border-[#0b0b0b] bg-brand-white shadow-[0_3cqmin_6cqmin_rgba(0,0,0,0.45)] ${web.app ? "box-content aspect-[560/1150]" : "aspect-[9/18.5]"}`}>
          <Image data-web-page="phone" src={web.phone} alt="" width={468} height={2340} sizes={`(min-width: 768px) ${small ? 10 : 18}vw, 32vw`} className="absolute left-0 top-0 h-auto w-full" />
        </div>
      </div>
      {web.app ? (
        <div className="pf-web-icon absolute">
          <Image data-web-icon src={web.app.icon} alt="" width={600} height={600} sizes="240px" priority={priority} className="h-auto w-full rounded-[22.6%] shadow-[0_2cqmin_4cqmin_rgba(0,0,0,0.35)]" />
        </div>
      ) : null}
      {invite ? <InviteTag text={invite} /> : null}
    </div>
  );
}
