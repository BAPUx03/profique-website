import { gsap } from "@/lib/gsap";

const GRAVITY = 2600;
const BOUNCE = 0.62;
/** Seconds the dot may fly before it is called home. */
const MAX_FLIGHT = 4;

/**
 * Lets people pick up the dot, throw it against the walls of `room` and watch it return to the end of the sentence.
 * Returns a cleanup function.
 */
export function throwDot(dot: HTMLElement, room: HTMLElement): () => void {
  const at = { x: 0, y: 0 };
  const speed = { x: 0, y: 0 };
  const walls = { left: 0, right: 0, top: 0, bottom: 0 };
  let grip: { x: number; y: number; time: number } | null = null;
  let frame = 0;

  const place = () => gsap.set(dot, { x: at.x, y: at.y });
  const squash = (side: "x" | "y") =>
    gsap.fromTo(dot, { scaleX: side === "x" ? 0.65 : 1.3, scaleY: side === "x" ? 1.3 : 0.65 }, { scaleX: 1, scaleY: 1, duration: 0.3, ease: "back.out(3)" });

  const goHome = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    gsap
      .timeline()
      .to(dot, { x: 0, duration: 0.7, ease: "power2.inOut" }, 0)
      .to(dot, { y: Math.min(at.y, 0) - 90, duration: 0.35, ease: "power2.out" }, 0)
      .to(dot, { y: 0, duration: 0.35, ease: "power2.in" }, 0.35)
      .add(() => squash("y"));
    Object.assign(at, { x: 0, y: 0 });
  };

  const fly = () => {
    const start = performance.now();
    let last = start;
    const step = (now: number) => {
      const seconds = Math.min((now - last) / 1000, 0.032);
      last = now;
      speed.y += GRAVITY * seconds;
      at.x += speed.x * seconds;
      at.y += speed.y * seconds;
      if (at.x < walls.left || at.x > walls.right) {
        at.x = Math.min(Math.max(at.x, walls.left), walls.right);
        speed.x *= -BOUNCE;
        squash("x");
      }
      if (at.y < walls.top || at.y > walls.bottom) {
        const landed = at.y > walls.bottom;
        at.y = Math.min(Math.max(at.y, walls.top), walls.bottom);
        if (Math.abs(speed.y) > 220) squash("y");
        speed.y *= -BOUNCE;
        if (landed) speed.x *= 0.86;
        if (landed && Math.abs(speed.y) < 130) return goHome();
      }
      place();
      if (now - start > MAX_FLIGHT * 1000) return goHome();
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  };

  const onDown = (event: PointerEvent) => {
    if (event.button !== 0) return;
    event.preventDefault();
    cancelAnimationFrame(frame);
    gsap.killTweensOf(dot);
    gsap.set(dot, { scaleX: 1, scaleY: 1, yPercent: 0 });
    at.x = Number(gsap.getProperty(dot, "x"));
    at.y = Number(gsap.getProperty(dot, "y"));
    const box = dot.getBoundingClientRect();
    const space = room.getBoundingClientRect();
    walls.left = at.x + space.left - box.left;
    walls.right = at.x + space.right - box.right;
    walls.top = at.y + Math.max(space.top, 0) - box.top;
    walls.bottom = at.y + Math.min(space.bottom, window.innerHeight) - box.bottom;
    Object.assign(speed, { x: 0, y: 0 });
    grip = { x: event.clientX, y: event.clientY, time: event.timeStamp };
    dot.setPointerCapture(event.pointerId);
    dot.dataset.held = "";
  };
  const onMove = (event: PointerEvent) => {
    if (!grip) return;
    const seconds = Math.max((event.timeStamp - grip.time) / 1000, 0.004);
    const moved = { x: event.clientX - grip.x, y: event.clientY - grip.y };
    // A little smoothing, so one shaky frame does not decide the throw.
    speed.x = speed.x * 0.4 + (moved.x / seconds) * 0.6;
    speed.y = speed.y * 0.4 + (moved.y / seconds) * 0.6;
    at.x = Math.min(Math.max(at.x + moved.x, walls.left), walls.right);
    at.y = Math.min(Math.max(at.y + moved.y, walls.top), walls.bottom);
    grip = { x: event.clientX, y: event.clientY, time: event.timeStamp };
    place();
  };
  const onUp = (event: PointerEvent) => {
    if (!grip) return;
    // Held still before letting go: it just drops.
    if (event.timeStamp - grip.time > 90) Object.assign(speed, { x: 0, y: 0 });
    speed.x = Math.min(Math.max(speed.x, -3200), 3200);
    speed.y = Math.min(Math.max(speed.y, -3200), 3200);
    grip = null;
    delete dot.dataset.held;
    fly();
  };

  dot.dataset.loose = "";
  dot.addEventListener("pointerdown", onDown);
  dot.addEventListener("pointermove", onMove);
  dot.addEventListener("pointerup", onUp);
  dot.addEventListener("pointercancel", onUp);
  return () => {
    cancelAnimationFrame(frame);
    delete dot.dataset.loose;
    dot.removeEventListener("pointerdown", onDown);
    dot.removeEventListener("pointermove", onMove);
    dot.removeEventListener("pointerup", onUp);
    dot.removeEventListener("pointercancel", onUp);
  };
}
