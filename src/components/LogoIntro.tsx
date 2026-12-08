import { useEffect, useRef, useState } from 'react';
import { gsap, lockScroll, prefersReducedMotion } from '../lib/motion';
import { Picture } from './Picture';

/*
 * The opening: a large logo on burgundy. Scrolling down (wheel, swipe or arrow keys) carries it up
 * into its place at the top of the header while the burgundy fades to reveal the hero. It happens
 * once per page load; after it has landed it never replays until the page is refreshed.
 * Skipped with reduced motion and when the link points at a section (e.g. /#gallery).
 */
const DISTANCE = 650; // px of scrolling from big logo to landed
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (n: number) => n * n * (3 - 2 * n);

export function LogoIntro() {
  const [active, setActive] = useState(() => !prefersReducedMotion() && !location.hash);
  const veil = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLDivElement>(null);
  const hint = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!active) return;
    // A refresh starts at the top, so the opening can play again.
    history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    document.documentElement.classList.add('intro-on');
    lockScroll(true);

    let target = 0;
    let shown = 0;
    let touchY = 0;
    const push = (px: number) => (target = clamp01(target + px / DISTANCE));

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      push(e.deltaY * (e.deltaMode === 1 ? 32 : 1));
    };
    const onTouchStart = (e: TouchEvent) => (touchY = e.touches[0].clientY);
    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      push((touchY - e.touches[0].clientY) * 1.8);
      touchY = e.touches[0].clientY;
    };
    const onKey = (e: KeyboardEvent) => {
      if (['ArrowDown', 'PageDown', ' '].includes(e.key)) push(DISTANCE * 0.34);
      else if (e.key === 'ArrowUp' || e.key === 'PageUp') push(-DISTANCE * 0.34);
      else if (['Tab', 'Enter', 'Escape', 'End'].includes(e.key)) target = 1;
      else return;
      if (e.key !== 'Tab') e.preventDefault();
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('keydown', onKey);

    const tick = () => {
      shown += (target - shown) * 0.12;
      if (target === 1 && shown > 0.995) shown = 1;
      const big = logo.current;
      const home = document.querySelector('.medallion__logo img')?.getBoundingClientRect();
      if (big && home && home.height) {
        const e = smooth(shown);
        const dx = home.left + home.width / 2 - window.innerWidth / 2;
        const dy = home.top + home.height / 2 - big.offsetTop;
        const scale = 1 + (home.height / big.offsetHeight - 1) * e;
        big.style.transform = `translate(-50%, -50%) translate3d(${(dx * e).toFixed(1)}px, ${(dy * e).toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
      }
      if (veil.current) veil.current.style.opacity = (1 - smooth(clamp01((shown - 0.25) / 0.75))).toFixed(3);
      if (hint.current) hint.current.style.opacity = clamp01(1 - shown * 5).toFixed(3);
      if (shown === 1) setActive(false); // landed: hand over to the header's own logo
    };
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('intro-on');
      lockScroll(false);
    };
  }, [active]);

  if (!active) return null;
  return (
    <div className="intro">
      <div ref={veil} className="intro__veil" />
      <div ref={logo} className="intro__logo">
        <Picture name="kck-gourmet-catering-logo" alt="KCK Gourmet Catering" sizes="(min-width: 768px) 400px, 70vw" priority />
      </div>
      <p ref={hint} className="intro__hint">
        Scroll to enter
      </p>
    </div>
  );
}
