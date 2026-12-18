import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

/**
 * Single place where GSAP plugins are registered. Import GSAP from here, never from "gsap" directly,
 * so the plugins are always registered before use.
 * Guarded to the browser so server rendering never touches window-only code.
 */
if (typeof window !== "undefined") {
  gsap.registerPlugin(Flip, ScrollTrigger, SplitText, CustomEase, useGSAP);
  // Brand easing cubic-bezier(.22,1,.36,1), usable as ease: "brand" in any tween.
  if (!CustomEase.get("brand")) {
    CustomEase.create("brand", "M0,0 C0.22,1 0.36,1 1,1");
  }
}

export { gsap, Flip, ScrollTrigger, SplitText, useGSAP, CustomEase };
