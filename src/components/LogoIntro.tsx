import { useEffect, useRef, useState } from 'react';
import { gsap, lockScroll, prefersReducedMotion } from '../lib/motion';
import { Picture } from './Picture';

/*
 * The opening: a large logo on burgundy that glides up into its place in the header on its own after
 * a short pause, while the burgundy fades to reveal the hero. Any scroll, swipe or key finishes it at
 * once, so nobody has to wait or work out how to get in. Plays once per page load.
 * Skipped with reduced motion and when the link points at a section (e.g. /#gallery).
 */
const HOLD = 900; // ms the big logo rests before gliding into the header
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (n: number) => n * n * (3 - 2 * n);

export function LogoIntro() {
  const [active, setActive] = useState(() => !prefersReducedMotion() && !location.hash);
  const veil = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active) return;
    // A refresh starts at the top, so the opening can play again.
    history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    document.documentElement.classList.add('intro-on');
    lockScroll(true);

    let target = 0;
    let shown = 0;
    // Safety: whatever the frame rate, the intro is gone a moment after it starts to glide.
    let cutoff = 0;
    const finish = () => {
      if (target === 1) return;
      target = 1;
      cutoff = window.setTimeout(() => setActive(false), 1800);
    };
    const auto = window.setTimeout(finish, HOLD);

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      finish();
    };
    const onTouchStart = () => finish();
    const onTouchMove = (e: TouchEvent) => e.preventDefault();
    const onKey = (e: KeyboardEvent) => {
      if (['ArrowDown', 'PageDown', ' ', 'Enter', 'Escape', 'End', 'Tab'].includes(e.key)) {
        finish();
        if (e.key !== 'Tab') e.preventDefault();
      }
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('keydown', onKey);

    // Time-based easing, so a slow or busy phone finishes as quickly as a fast laptop.
    const tick = (_t: number, dt: number) => {
      shown += (target - shown) * (1 - Math.pow(0.91, Math.min(dt, 100) / 16.7));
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
      if (shown === 1) setActive(false); // landed: hand over to the header's own logo
    };
    gsap.ticker.add(tick);

    return () => {
      window.clearTimeout(auto);
      window.clearTimeout(cutoff);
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
        <Picture name="kck-gourmet-catering-logo" alt="KCK Caterers" sizes="(min-width: 768px) 400px, 70vw" priority />
      </div>
    </div>
  );
}
