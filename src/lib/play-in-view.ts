import { gsap } from "@/lib/gsap";
import { onIntroReady } from "@/lib/intro";

/**
 * Plays the animations only while the scene can be seen. Returns a cleanup function.
 * In the phone stack a card stays in place under the next one, so a covered scene counts as out of view.
 */
export function playInView(root: HTMLElement, animations: { play: () => void; pause: () => void }[]): () => void {
  let inView = false;
  let covered = false;
  let playing: boolean | undefined;
  const update = () => {
    const next = inView && !covered;
    if (next === playing) return;
    playing = next;
    root.classList.toggle("pf-scene-on", next);
    animations.forEach((animation) => (next ? animation.play() : animation.pause()));
  };
  const observer = new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting;
      update();
    },
    { threshold: 0.12 },
  );
  observer.observe(root);

  const card = root.closest<HTMLElement>("[data-phone-item]");
  const nextCard = card?.nextElementSibling;
  let cover: IntersectionObserver | undefined;
  let hide: IntersectionObserver | undefined;
  if (card && nextCard && getComputedStyle(card).position === "sticky") {
    // The next card has reached the top third of the screen: this one is behind it.
    cover = new IntersectionObserver(
      ([entry]) => {
        covered = entry.isIntersecting;
        update();
      },
      { rootMargin: "0px 0px -65% 0px" },
    );
    cover.observe(nextCard);
    // The next card has arrived under the header. Nothing of this scene can be seen, so the phone need not draw it.
    hide = new IntersectionObserver(([entry]) => void (root.style.visibility = entry.isIntersecting ? "hidden" : ""), { rootMargin: `0px 0px ${90 - window.innerHeight}px 0px` });
    hide.observe(nextCard);
  }
  return () => {
    observer.disconnect();
    cover?.disconnect();
    hide?.disconnect();
    root.style.visibility = "";
  };
}

/**
 * The browser skips scenes that are off screen, and their lazy pictures with them (content-visibility in globals.css).
 * This loads the pictures a screen and a half ahead, so a scene is complete when the reader gets there.
 */
export function loadAhead(root: HTMLElement): () => void {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      root.querySelectorAll<HTMLImageElement>("img[loading='lazy']").forEach((image) => {
        // Pictures that this screen size does not show have no box.
        if (image.getClientRects().length) image.loading = "eager";
      });
    },
    { rootMargin: "150% 0px" },
  );
  observer.observe(root);
  return () => observer.disconnect();
}

/** Scenes that still have to be built. They are built one at a time while the browser has nothing else to do. */
const waiting = new Set<() => void>();
let idle = false;

function buildNext() {
  const [first] = waiting;
  if (!first) {
    idle = false;
    return;
  }
  first();
  scheduleNext();
}

function scheduleNext() {
  // Safari has no requestIdleCallback.
  if ("requestIdleCallback" in window) window.requestIdleCallback(buildNext, { timeout: 1500 });
  else setTimeout(buildNext, 150);
}

/**
 * Builds a scene's animations after the page has opened, so a long page starts fast and scrolling does not stop for it.
 * A scene the reader reaches first is built at once. The build function may return a cleanup. Everything it creates is reverted with it.
 */
export function whenNear(root: HTMLElement, build: () => void | (() => void)): () => void {
  let context: gsap.Context | undefined;
  let observer: IntersectionObserver | undefined;
  const start = () => {
    waiting.delete(start);
    observer?.disconnect();
    context = gsap.context(build, root);
  };
  const stopLoading = loadAhead(root);
  const box = root.getBoundingClientRect();
  if (box.top < window.innerHeight && box.bottom > 0) {
    start();
  } else {
    waiting.add(start);
    observer = new IntersectionObserver(([entry]) => entry.isIntersecting && start(), { rootMargin: "25% 0px" });
    observer.observe(root);
  }
  const unsubscribe = onIntroReady(() => {
    if (idle) return;
    idle = true;
    scheduleNext();
  });
  return () => {
    unsubscribe();
    stopLoading();
    waiting.delete(start);
    observer?.disconnect();
    context?.revert();
  };
}
