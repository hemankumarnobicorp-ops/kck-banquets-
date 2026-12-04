import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/motion';
import { Picture } from './Picture';

/*
 * A red telephone handset hanging by its coiled cord from the top of the Enquire section.
 * When the section comes into view it drops in from above and the cord catches it with a bounce;
 * after that it sways gently on its own. Drag it (mouse or finger) to swing it, or brush past it
 * with the mouse to give it a nudge. Scrolling far back up re-arms the drop.
 * With reduced motion it simply hangs still.
 *
 * Simulation: angle `a` (degrees) of a pendulum pivoting at the top of the cord, and a vertical
 * offset `y` (px) for the fall and the springy catch of the cord.
 */
const PIVOT_X = 0.4262; // where the cord leaves the top of the cut-out, as a fraction of its width
const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v));

export function HangingPhone() {
  const root = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const grip = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    const swing = body.current;
    const hit = grip.current;
    const section = el?.closest('section');
    if (!el || !swing || !hit || !section || prefersReducedMotion()) return;

    const s = { a: 0, v: 0, y: 0, vy: 0, state: 'waiting' as 'waiting' | 'falling' | 'hanging' };
    let lastY = window.scrollY;
    let push = 0;
    let drag: { id: number; target: number } | null = null;

    const hide = () => {
      s.state = 'waiting';
      s.y = -(el.offsetHeight + section.getBoundingClientRect().height * 0.15 + 200);
      s.vy = 0;
      s.a = 0;
      s.v = 0;
    };
    hide();

    /** Angle (deg) that points the handset at the pointer, as if held there by the cord. */
    const angleTo = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = r.left + r.width * PIVOT_X;
      const py = r.top + s.y;
      return clamp((-Math.atan2(e.clientX - px, Math.max(30, e.clientY - py)) * 180) / Math.PI, 75);
    };

    const onDown = (e: PointerEvent) => {
      if (s.state !== 'hanging' || (e.pointerType === 'mouse' && e.button !== 0)) return;
      e.preventDefault();
      try {
        hit.setPointerCapture(e.pointerId);
      } catch {
        /* the window listeners below still follow the pointer */
      }
      drag = { id: e.pointerId, target: angleTo(e) };
      el.classList.add('is-held');
    };
    const onDrag = (e: PointerEvent) => {
      if (drag && e.pointerId === drag.id) drag.target = angleTo(e);
    };
    // Brushing past with the mouse nudges it the way the pointer travels.
    const onMove = (e: PointerEvent) => {
      if (!drag && e.pointerType === 'mouse' && s.state === 'hanging') push -= clamp(e.movementX, 40) * 0.35;
    };
    const onUp = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      drag = null;
      el.classList.remove('is-held');
    };
    hit.addEventListener('pointerdown', onDown);
    hit.addEventListener('pointermove', onMove);
    window.addEventListener('pointermove', onDrag);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);

    const tick = (t: number, dtMs: number) => {
      const sy = window.scrollY;
      const dy = clamp(sy - lastY, 90);
      lastY = sy;
      const r = section.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.top > vh * 1.6 && s.state !== 'waiting') hide(); // scrolled well back up: ready to fall again
      if (s.state === 'waiting') {
        if (r.top < vh * 0.55 && r.bottom > 0) {
          s.state = 'falling';
          s.v = 32; // it tumbles in with a little sideways swing
        } else {
          swing.style.transform = `translate3d(0, ${s.y.toFixed(1)}px, 0)`;
          return;
        }
      }
      if (r.bottom < -50 || r.top > vh + 50) return;
      const dt = Math.min(dtMs / 1000, 1 / 30);

      // Vertical: free fall, then the cord catches it and springs back.
      if (s.state === 'falling') {
        s.vy += 3400 * dt;
        s.y += s.vy * dt;
        if (s.y >= 0) {
          s.state = 'hanging';
          s.vy *= 0.35; // the coiled cord soaks up most of the jolt
        }
      } else {
        s.vy += (-260 * s.y - 9 * s.vy) * dt;
        s.y += s.vy * dt;
      }

      // Swing: a lightly damped pendulum in a faint draught, nudged by scrolling and the pointer.
      if (drag) {
        const pull = (drag.target - s.a) * 90 - s.v * 12;
        s.v += pull * dt;
      } else {
        const breeze = 4.2 * Math.sin(t * 0.7) + 2.4 * Math.sin(t * 1.9 + 1.3);
        s.v += (-7.5 * s.a - 0.55 * s.v + breeze) * dt + dy * 0.04 + push;
      }
      push = 0;
      s.a = clamp(s.a + s.v * dt, 80);

      swing.style.transform = `translate3d(0, ${s.y.toFixed(1)}px, 0) rotate(${s.a.toFixed(3)}deg)`;
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      hit.removeEventListener('pointerdown', onDown);
      hit.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointermove', onDrag);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, []);

  return (
    <div ref={root} className="phone" aria-hidden="true">
      <div ref={body} className="phone__swing">
        <span className="phone__cord" />
        <Picture name="enquire-phone" alt="" sizes="(min-width: 1024px) 140px, 90px" className="phone__img" />
        <span ref={grip} className="phone__grip" />
      </div>
    </div>
  );
}
