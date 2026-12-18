"use client";

import { useEffect, useRef, useState } from "react";
import { useLenis } from "@/components/motion/SmoothScroll";

/** Click copies the address. If the clipboard is blocked, it opens the mail app instead. */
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
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
      <button
        type="button"
        onClick={copy}
        data-cursor="link"
        aria-label={`Copy email address ${email}`}
        className="group min-w-0 cursor-pointer py-1 text-left"
      >
        <span className="draw-underline [overflow-wrap:anywhere]">{email}</span>
      </button>
      <span role="status" className={`text-[15px] ${copied ? "text-brand-lime" : "text-muted"}`}>
        {copied ? "Copied" : "Tap to copy"}
      </span>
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
    <button type="button" onClick={toTop} data-cursor="link" className="group cursor-pointer py-2">
      <span className="draw-underline">Back to top ↑</span>
    </button>
  );
}
