import type { Project } from "@/content/types";

/** The leading colour of a brand: the first one in its scene. */
export const tintOf = (project: Project): string | undefined => project.scene?.background.match(/#[0-9a-f]{6}/i)?.[0];

/** Black or white, whichever reads better on the colour. */
export function inkOn(colour: string): string {
  const [red, green, blue] = [1, 3, 5].map((start) => parseInt(colour.slice(start, start + 2), 16));
  return red * 0.299 + green * 0.587 + blue * 0.114 > 140 ? "#0b0b0b" : "#ffffff";
}
