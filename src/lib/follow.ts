import type { PointerEvent } from "react";

/** How much of the distance the sign covers in a 60 Hz frame. */
const PULL = 0.16;
const MARGIN = 12;

/**
 * The sign on a scene card ("Open the pack") follows the mouse over the picture and goes back to its place afterwards.
 * Put the two handlers on the card. Touch and reduced motion leave the sign where it is.
 */
export function followSign() {
  let sign: HTMLElement | null = null;
  let frame = 0;
  let time = 0;
  const now = { x: 0, y: 0 };
  const goal = { x: 0, y: 0 };

  const step = (at: number) => {
    const share = 1 - (1 - PULL) ** Math.min((at - time) / 16.7, 4);
    time = at;
    now.x += (goal.x - now.x) * share;
    now.y += (goal.y - now.y) * share;
    const arrived = Math.abs(goal.x - now.x) + Math.abs(goal.y - now.y) < 0.2;
    if (arrived) Object.assign(now, goal);
    if (sign) sign.style.transform = now.x || now.y ? `translate(${now.x.toFixed(1)}px, ${now.y.toFixed(1)}px)` : "";
    frame = arrived ? 0 : requestAnimationFrame(step);
  };
  const run = () => {
    if (frame) return;
    time = performance.now();
    frame = requestAnimationFrame(step);
  };

  return {
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      sign = event.currentTarget.querySelector<HTMLElement>("[data-sign]");
      const scene = sign?.parentElement;
      if (!sign || !scene) return;
      const picture = scene.getBoundingClientRect();
      if (event.clientY > picture.bottom) {
        Object.assign(goal, { x: 0, y: 0 });
      } else {
        // The card may still be growing into place, so sizes on screen are turned back into its own.
        const scale = picture.width / scene.offsetWidth;
        const x = (event.clientX - picture.left) / scale;
        const y = (event.clientY - picture.top) / scale + 36;
        const halfWidth = sign.offsetWidth / 2 + MARGIN;
        const halfHeight = sign.offsetHeight / 2 + MARGIN;
        const box = sign.getBoundingClientRect();
        const homeX = ((box.left + box.right) / 2 - picture.left) / scale - now.x;
        const homeY = ((box.top + box.bottom) / 2 - picture.top) / scale - now.y;
        goal.x = Math.min(Math.max(x, halfWidth), scene.offsetWidth - halfWidth) - homeX;
        goal.y = Math.min(Math.max(y, halfHeight), scene.offsetHeight - halfHeight) - homeY;
      }
      run();
    },
    onPointerLeave: () => {
      Object.assign(goal, { x: 0, y: 0 });
      if (sign) run();
    },
  };
}
