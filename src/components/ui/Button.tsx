"use client";

import { TransitionLink } from "@/components/motion/TransitionLink";
import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "dark" | "outline-dark";
export type ButtonSize = "lg" | "md" | "sm";

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Direction of the arrow that appears in the dot. */
  arrow?: "right" | "down" | "left";
  /** The dot pulses while something is on its way. */
  busy?: boolean;
  /** The dot stays open with a tick: it worked. */
  done?: boolean;
  children: ReactNode;
  className?: string;
}

interface LinkButtonProps extends SharedProps {
  href: string;
  /** For a file, or an address outside the site: a normal link without the page change. */
  download?: boolean;
  target?: "_blank";
  onClick?: () => void;
  type?: never;
  disabled?: never;
}

interface NativeButtonProps
  extends SharedProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> {
  href?: undefined;
}

export type ButtonProps = LinkButtonProps | NativeButtonProps;

/** --dot is the colour the dot spreads over the button, --on the text on top of it, --edge the border then (the dot colour if not given). */
const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "bg-brand-lime text-brand-black border-transparent [--dot:var(--brand-black)] [--edge:var(--brand-lime)] [--on:var(--brand-lime)]",
  secondary: "bg-transparent text-brand-white border-brand-white [--dot:var(--brand-lime)] [--on:var(--brand-black)]",
  dark: "bg-brand-black text-brand-lime border-brand-black [--dot:var(--brand-lime)] [--on:var(--brand-black)]",
  "outline-dark": "bg-transparent text-brand-black border-brand-black [--dot:var(--brand-black)] [--on:var(--brand-lime)]",
};

/** Where the arrow in the dot points. */
const ARROW_TURN = { right: "", down: "rotate-90", left: "rotate-180" };

const SIZE_CLASSES: Record<ButtonSize, string> = {
  lg: "min-h-16 px-10 py-5 text-lg",
  md: "min-h-12 px-6 py-3 text-[15px]",
  sm: "min-h-10 px-4 py-2 text-sm",
};

const BASE_CLASSES = [
  "pf-btn group inline-flex items-center justify-center gap-3 rounded-pill border",
  "font-body font-bold leading-[1.25] no-underline select-none",
  "cursor-pointer transition-[color,border-color,scale] duration-normal ease-brand",
  "active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-55",
].join(" ");

/**
 * Text-roll label: the text is rendered twice. On hover the first copy slides up and out
 * while the second slides in from below (300ms, brand easing).
 * Under prefers-reduced-motion the global rule collapses the duration, so it switches instantly.
 */
export function RollingLabel({ children }: { children: ReactNode }) {
  return (
    <span className="relative block h-[1.25em] overflow-hidden">
      <span className="block transition-transform duration-normal ease-brand group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 block translate-y-full transition-transform duration-normal ease-brand group-hover:translate-y-0"
      >
        {children}
      </span>
    </span>
  );
}

/** The lime dot of the studio. Over a button it spreads until it fills the pill, and an arrow stays in its place. */
export function ButtonDot({ arrow = "right", done = false }: { arrow?: keyof typeof ARROW_TURN; done?: boolean }) {
  return (
    <span aria-hidden="true" className="pf-btn-dot">
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={done ? "" : ARROW_TURN[arrow]}>
        <path d={done ? "M2 8.5l4 4 8-9" : "M2 8h12M9 3l5 5-5 5"} />
      </svg>
    </span>
  );
}

/**
 * Pill button. Renders a Next.js Link when given href, otherwise a native button.
 */
export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", arrow, busy, done, children, className } = props;
  const classes = [
    BASE_CLASSES,
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className ?? "",
  ]
    .join(" ")
    .trim();

  const label = (
    <>
      <RollingLabel>{children}</RollingLabel>
      <ButtonDot arrow={arrow} done={done} />
    </>
  );

  const state = { "data-busy": busy || undefined, "data-done": done || undefined };

  if (props.href !== undefined) {
    const { href, download, target, onClick } = props;
    if (download || !/^[/#]/.test(href)) {
      return (
        <a href={href} download={download} target={target} rel={target && "noopener noreferrer"} onClick={onClick} className={classes} {...state}>
          {label}
        </a>
      );
    }
    return (
      <TransitionLink href={href} onClick={onClick} className={classes} {...state}>
        {label}
      </TransitionLink>
    );
  }

  const { onClick, disabled, type = "button", "aria-label": ariaLabel } = props;
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={classes}
      {...state}
    >
      {label}
    </button>
  );
}
