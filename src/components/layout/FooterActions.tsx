"use client";

import { useEffect, useRef, useState } from "react";
import { useLenis } from "@/components/motion/SmoothScroll";

/** The address, as big as the page allows. Click copies it; if the clipboard is blocked, it opens the mail app instead. */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <div>
      <p className="pf-label flex gap-3 text-muted">
        Say hello
        <span role="status" className={copied ? "text-brand-lime" : ""}>
          {copied ? "· Copied to clipboard" : "· Click to copy"}
        </span>
      </p>
      <button
        type="button"
        onClick={copy}
        data-cursor={copied ? "Copied" : "Copy"}
        aria-label={`Copy email address ${email}`}
        className="group mt-3 block max-w-full cursor-pointer text-left"
      >
        <span className="pf-display block text-[clamp(34px,7.2vw,120px)] transition-colors duration-normal ease-brand [overflow-wrap:anywhere] group-hover:text-brand-lime">
          {email}
        </span>
      </button>
    </div>
  );
}

export function BackToTop() {
  const lenis = useLenis();
  const toTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0 });
  };
  return (
    <button type="button" onClick={toTop} className="group cursor-pointer py-2">
      <span className="draw-underline">Back to top ↑</span>
    </button>
  );
}
