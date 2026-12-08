import Lenis from "lenis";

let lenis: Lenis | null = null;
let locked = false;
let pending: (() => void) | null = null;

export function initScroll() {
  if (lenis || matchMedia("(prefers-reduced-motion: reduce)").matches) return lenis;
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, touchMultiplier: 1.2 });
  const raf = (t: number) => {
    lenis?.raf(t);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
  return lenis;
}

/**
 * Smooth-scroll to a section. If a menu, sheet or the command palette still
 * has scrolling locked, the jump waits until it unlocks, so navigation from
 * inside an overlay always lands.
 */
export function scrollToId(id: string) {
  const go = () => {
    const el = id === "top" ? document.body : document.getElementById(id);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.4, force: true }); // html scroll-padding-top clears the header
    else el.scrollIntoView({ behavior: "smooth" });
    history.replaceState(null, "", id === "top" ? location.pathname : `#${id}`);
  };
  if (locked) pending = go;
  else go();
}

export function setScrollLocked(next: boolean) {
  if (next === locked) return;
  locked = next;
  document.documentElement.style.overflow = next ? "hidden" : "";
  if (lenis) next ? lenis.stop() : lenis.start();
  if (!next && pending) {
    const run = pending;
    pending = null;
    // one frame for the overlay's styles to release the page
    requestAnimationFrame(run);
  }
}
