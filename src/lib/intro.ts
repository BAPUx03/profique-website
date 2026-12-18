/**
 * Handshake between the preloader and the hero: the hero intro waits until the preloader
 * has finished (or was skipped). Lives outside React because the two are siblings.
 */
let ready = false;
const listeners = new Set<() => void>();

export function markIntroReady() {
  if (ready) return;
  ready = true;
  listeners.forEach((listener) => listener());
  listeners.clear();
}

/** Runs the callback once the intro may play. Returns an unsubscribe function. */
export function onIntroReady(callback: () => void): () => void {
  if (ready) {
    callback();
    return () => {};
  }
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}
