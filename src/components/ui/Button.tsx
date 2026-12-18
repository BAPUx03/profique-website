"use client";

import { TransitionLink } from "@/components/motion/TransitionLink";
import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "fill" | "dark" | "outline-dark";
export type ButtonSize = "lg" | "md" | "sm";

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

interface LinkButtonProps extends SharedProps {
  href: string;
  onClick?: never;
  type?: never;
  disabled?: never;
}

interface NativeButtonProps
  extends SharedProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> {
  href?: undefined;
}

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "bg-brand-lime text-brand-black border-transparent hover:bg-brand-lime-hover",
  secondary: "bg-transparent text-brand-white border-brand-white hover:bg-surface",
  fill: "fill-up bg-transparent text-brand-white border-brand-white hover:text-brand-black",
  dark: "bg-brand-black text-brand-lime border-brand-black",
  "outline-dark": "bg-transparent text-brand-black border-brand-black",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  lg: "min-h-16 px-10 py-5 text-lg",
  md: "min-h-12 px-6 py-3 text-[15px]",
  sm: "min-h-10 px-4 py-2 text-sm",
};

const BASE_CLASSES = [
  "group inline-flex items-center justify-center rounded-pill border",
  "font-body font-bold leading-[1.25] no-underline select-none",
  "cursor-pointer transition-[background-color,color,scale] duration-fast ease-brand",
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

/**
 * Pill button. Renders a Next.js Link when given href, otherwise a native button.
 */
export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", children, className } = props;
  const classes = [
    BASE_CLASSES,
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className ?? "",
  ]
    .join(" ")
    .trim();

  const label = <RollingLabel>{children}</RollingLabel>;

  // Every button and button-like link is a custom-cursor target.
  if (props.href !== undefined) {
    return (
      <TransitionLink href={props.href} className={classes} data-cursor="link">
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
      data-cursor="link"
      className={classes}
    >
      {label}
    </button>
  );
}
