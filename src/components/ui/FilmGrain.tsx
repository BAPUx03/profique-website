const TILE = encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="240" height="240" filter="url(#g)"/></svg>',
);

/**
 * Film-grain overlay. A small feTurbulence tile, generated inline and repeated, so the browser
 * draws the noise once. Fixed, click-through, about 4% opacity and hidden from assistive tech.
 * Phones skip it: nobody sees it there, but the phone would blend it over every frame.
 * It shifts a little in steps, like film (.pf-grain), which only moves the layer and never repaints it.
 */
export function FilmGrain() {
  return (
    <div
      aria-hidden="true"
      className="pf-grain pointer-events-none fixed -inset-[10%] z-[65] opacity-[0.04] max-md:hidden"
      style={{ backgroundImage: `url("data:image/svg+xml,${TILE}")` }}
    />
  );
}
