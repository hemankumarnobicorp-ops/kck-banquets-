import { useRef, type ReactNode } from 'react';
import { useGsap } from '../lib/hooks';
import { MQ, gsap, scrollState } from '../lib/motion';

type Props = {
  children: ReactNode;
  /** Seconds for one loop at rest. */
  duration?: number;
  /** -1 runs right-to-left (default), 1 runs left-to-right. */
  direction?: 1 | -1;
  /** Speed up with scroll velocity and flip with scroll direction. */
  velocity?: boolean;
  className?: string;
  label?: string;
};

/**
 * Infinite marquee: content is rendered twice and the track loops at -50%.
 * Disabled (static, wrapping) under prefers-reduced-motion.
 */
export function Marquee({ children, duration = 30, direction = -1, velocity = true, className = '', label }: Props) {
  const root = useRef<HTMLDivElement>(null);

  useGsap(
    root,
    (mm, el) => {
      mm.add(MQ.motion, () => {
        const track = el.querySelector<HTMLElement>('.marquee__track');
        if (!track) return;
        gsap.set(track, { xPercent: direction === -1 ? 0 : -50 });
        const tween = gsap.to(track, {
          xPercent: direction === -1 ? -50 : 0,
          duration,
          ease: 'none',
          repeat: -1,
        });
        // Start deep into the infinite timeline so a negative timeScale (scrolling up) can run backwards indefinitely.
        tween.totalTime(duration * 500);
        // Off screen it stops entirely: no transform writes, no ticker work.
        let onScreen = true;
        const io = new IntersectionObserver(([e]) => {
          onScreen = e.isIntersecting;
          if (onScreen) tween.resume();
          else tween.pause();
        });
        io.observe(el);
        if (!velocity) {
          const pause = () => gsap.to(tween, { timeScale: 0.15, duration: 0.6, ease: 'power2.out' });
          const play = () => gsap.to(tween, { timeScale: 1, duration: 0.6, ease: 'power2.out' });
          el.addEventListener('pointerenter', pause);
          el.addEventListener('pointerleave', play);
          return () => {
            io.disconnect();
            el.removeEventListener('pointerenter', pause);
            el.removeEventListener('pointerleave', play);
          };
        }
        let current = 1;
        const tick = () => {
          if (!onScreen) return;
          const boost = Math.min(Math.abs(scrollState.velocity) * 0.22, 5);
          const target = scrollState.direction * (1 + boost);
          current += (target - current) * 0.08;
          tween.timeScale(current);
        };
        gsap.ticker.add(tick);
        return () => {
          io.disconnect();
          gsap.ticker.remove(tick);
        };
      });
    },
    [duration, direction, velocity],
  );

  return (
    <div ref={root} className={`marquee ${className}`} role={label ? 'marquee' : undefined} aria-label={label}>
      <div className="marquee__track">
        <div className="marquee__group">{children}</div>
        <div className="marquee__group" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
