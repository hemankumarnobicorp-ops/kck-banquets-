import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText, Draggable, InertiaPlugin);
gsap.defaults({ ease: 'expo.out', duration: 1 });

/** Media-query conditions shared by every gsap.matchMedia() block. */
export const MQ = {
  motion: '(prefers-reduced-motion: no-preference)',
  reduce: '(prefers-reduced-motion: reduce)',
  desktop: '(min-width: 1024px)',
  fine: '(hover: hover) and (pointer: fine)',
} as const;

export const prefersReducedMotion = () => window.matchMedia(MQ.reduce).matches;
export const isFinePointer = () => window.matchMedia(MQ.fine).matches;

/** Live scroll velocity (px/frame-ish) and direction, read by marquees and the medallion. */
export const scrollState = { velocity: 0, direction: 1 as 1 | -1 };

let lenis: Lenis | null = null;

export function initLenis() {
  if (lenis || prefersReducedMotion()) return lenis;
  lenis = new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 1 });
  lenis.on('scroll', (l: Lenis) => {
    scrollState.velocity = l.velocity;
    if (l.direction) scrollState.direction = l.direction as 1 | -1;
    ScrollTrigger.update();
  });
  gsap.ticker.add(lenisRaf);
  if (import.meta.env.DEV) (window as unknown as { __lenis: Lenis }).__lenis = lenis;
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

function lenisRaf(time: number) {
  lenis?.raf(time * 1000);
}

export function destroyLenis() {
  gsap.ticker.remove(lenisRaf);
  lenis?.destroy();
  lenis = null;
}

export const getLenis = () => lenis;

export function lockScroll(locked: boolean) {
  if (locked) {
    lenis?.stop();
    document.documentElement.classList.add('is-locked');
  } else {
    lenis?.start();
    document.documentElement.classList.remove('is-locked');
  }
}

/** Smooth-scroll to an anchor, then move focus there for keyboard and screen-reader users. */
export function scrollToHash(hash: string) {
  const target = hash === '#top' ? document.body : document.querySelector<HTMLElement>(hash);
  if (!target) return;
  const focusTarget = () => {
    if (target === document.body) return;
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  };
  if (lenis) {
    lenis.scrollTo(hash === '#top' ? 0 : target, { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4), onComplete: focusTarget });
  } else {
    if (hash === '#top') window.scrollTo({ top: 0 });
    else target.scrollIntoView();
    focusTarget();
  }
  history.replaceState(null, '', hash === '#top' ? location.pathname : hash);
}

export { gsap, ScrollTrigger, SplitText, Draggable };
