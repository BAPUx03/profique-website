/**
 * Film-grain overlay. Generated inline with an feTurbulence filter (no image files).
 * Fixed, click-through, ~4% opacity. Purely decorative, so it is hidden from assistive tech.
 */
export function FilmGrain() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none fixed inset-0 z-[65] h-full w-full opacity-[0.04]"
    >
      <filter id="pf-grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#pf-grain)" />
    </svg>
  );
}
