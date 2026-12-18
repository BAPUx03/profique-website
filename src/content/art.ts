import art from "./art.json";
import type { SizedImage } from "./types";

type Folder = Exclude<keyof typeof art, "cuts">;
export type CutName = keyof typeof art.cuts;

/** A pack, logo or mark on a transparent background. */
export function cut(name: CutName, alt = ""): SizedImage {
  const [width, height] = art.cuts[name];
  return { src: `/work/cut/${name}.webp`, alt, width, height };
}

/** Every image of a folder in public/work, in order. */
export function folder(name: Folder, brand: string): SizedImage[] {
  return art[name].map((entry, index) => {
    const [width, height, title] = entry as [number, number, string];
    return { src: `/work/${name}/${String(index + 1).padStart(2, "0")}.webp`, alt: `${brand}: ${title}`, width, height };
  });
}
