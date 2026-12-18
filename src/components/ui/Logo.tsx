import Image from "next/image";

export type LogoVariant = "wordmark" | "mark";
export type LogoColor = "white" | "black" | "lime";

export interface LogoProps {
  variant: LogoVariant;
  color: LogoColor;
  /** Plays the .logo-reveal clip-path reveal. Reduced motion shows the static logo. */
  animated?: boolean;
  /** Rendered height in px. Width follows the SVG's own aspect ratio. */
  height?: number;
  className?: string;
  /** Alt text. Defaults to "Profique". Pass "" for purely decorative use. */
  alt?: string;
  priority?: boolean;
}

/**
 * The SVG viewBoxes include a 2-unit bleed on the top and left, so the intrinsic sizes are:
 *  wordmark: 584 x 123
 *  mark:     152 x 123
 */
const DIMENSIONS: Record<LogoVariant, { width: number; height: number }> = {
  wordmark: { width: 584, height: 123 },
  mark: { width: 152, height: 123 },
};

/** Logo files are served from /public/brand and used exactly as delivered. */
export function Logo({
  variant,
  color,
  animated = false,
  height,
  className,
  alt = "Profique",
  priority = false,
}: LogoProps) {
  const { width: baseWidth, height: baseHeight } = DIMENSIONS[variant];
  const renderHeight = height ?? baseHeight;
  const renderWidth = Math.round((renderHeight / baseHeight) * baseWidth);
  const src = `/brand/profique-${variant}-${color}.svg`;

  return (
    <Image
      src={src}
      alt={alt}
      width={renderWidth}
      height={renderHeight}
      unoptimized
      priority={priority}
      className={[animated ? "logo-reveal" : "", className ?? ""].join(" ").trim()}
    />
  );
}
