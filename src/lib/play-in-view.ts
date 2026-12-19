/** Plays the animations only while the scene is on screen. Returns a cleanup function. */
export function playInView(root: HTMLElement, animations: { play: () => void; pause: () => void }[]): () => void {
  const observer = new IntersectionObserver(
    ([entry]) => {
      root.classList.toggle("pf-scene-on", entry.isIntersecting);
      animations.forEach((animation) => (entry.isIntersecting ? animation.play() : animation.pause()));
    },
    { threshold: 0.12 },
  );
  observer.observe(root);
  return () => observer.disconnect();
}
