import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Smooth, eased wheel scrolling for the whole page (Lenis).
 * Touch keeps the device's native scroll; reduced-motion users keep the browser default.
 * In-page links (#sobre, #agendar…) glide too, offset by the fixed header.
 */
let lenis: Lenis | null = null;

export function startSmoothScroll() {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (document.documentElement.classList.contains("still")) return;

  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => 1 - Math.pow(1 - t, 4),
    wheelMultiplier: 0.9,
    anchors: { offset: -72 },
  });

  const raf = (time: number) => {
    lenis?.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
}

/** Freeze page scrolling while an overlay (the mobile menu) is open. */
export function setScrollLocked(locked: boolean) {
  if (!lenis) return;
  if (locked) lenis.stop();
  else lenis.start();
}

/** Scroll to an in-page anchor even if scrolling was frozen a moment ago (mobile menu links). */
export function scrollToHash(hash: string) {
  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return;
  if (lenis) {
    lenis.start();
    lenis.scrollTo(target, { offset: -72 });
  } else {
    target.scrollIntoView({ behavior: "smooth" });
  }
  history.replaceState(null, "", hash);
}
