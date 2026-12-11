import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { awards } from '../content/content';
import { gsap, prefersReducedMotion } from '../lib/motion';
import { Picture } from '../components/Picture';
import { Marquee } from '../components/Marquee';
import { SectionHeading } from '../components/SectionHeading';

/*
 * The award photos as a fanned stack of prints: the front print leans left, the rest fan out
 * behind it to the right. Every few seconds the front print is flicked away to the lower left and
 * slips back in at the rear while the next one swings forward. It also moves with the arrows,
 * the arrow keys, a click, or by flicking the front print with the mouse or a finger.
 * Autoplay pauses on hover, focus and off screen; with reduced motion nothing moves on its own.
 */
const photos = awards.photos;
const N = photos.length;
const INTERVAL = 1.7; // seconds each photo stays in front
const wrap = (n: number) => ((n % N) + N) % N;

/** Resting pose for a print at depth d (0 = front). Percentages are of the print's own size. */
const pose = (d: number) => ({ xPercent: d * 12, yPercent: -d * 2, rotation: -9 + d * 4.5, scale: 1 - d * 0.03, x: 0, y: 0 });
const z = (d: number) => 10 - d;

export function Awards() {
  const root = useRef<HTMLElement>(null);
  const stack = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLLIElement | null)[]>([]);
  const st = useRef({ front: 0, busy: false, elapsed: 0, hover: false, focus: false });
  const [front, setFront] = useState(0);
  const [announce, setAnnounce] = useState('');

  const depthOf = (i: number) => wrap(i - st.current.front);

  /** Flick the front print away (in direction dx, dy) and bring the next one forward. */
  const next = useCallback((manual = false, dx = -1, dy = 0.45) => {
    const s = st.current;
    if (s.busy) return;
    const reduce = prefersReducedMotion();
    const leaving = cards.current[s.front];
    s.front = wrap(s.front + 1);
    s.elapsed = 0;
    if (!leaving) return;
    if (reduce) {
      cards.current.forEach((c, i) => c && gsap.set(c, { ...pose(depthOf(i)), zIndex: z(depthOf(i)) }));
    } else {
      s.busy = true;
      const len = Math.hypot(dx, dy) || 1;
      gsap
        .timeline({ onComplete: () => void (s.busy = false) })
        .set(leaving, { zIndex: 20 })
        .to(leaving, { xPercent: (dx / len) * 120, yPercent: (dy / len) * 120, x: 0, y: 0, rotation: dx < 0 ? -32 : 24, duration: 0.36, ease: 'power2.in' })
        .set(leaving, { zIndex: z(N - 1) })
        .to(leaving, { ...pose(N - 1), duration: 0.45, ease: 'power3.out' });
      cards.current.forEach((c, i) => {
        if (!c || c === leaving) return;
        gsap.set(c, { zIndex: z(depthOf(i)) });
        gsap.to(c, { ...pose(depthOf(i)), duration: 0.55, delay: 0.1, ease: 'power3.out', overwrite: 'auto' });
      });
    }
    setFront(s.front);
    if (manual) setAnnounce(`Photo ${s.front + 1} of ${N}`);
  }, []);

  /** The print at the back slides out to the lower left and comes round to the front. */
  const prev = useCallback(() => {
    const s = st.current;
    if (s.busy) return;
    s.front = wrap(s.front - 1);
    s.elapsed = 0;
    const coming = cards.current[s.front];
    if (!coming) return;
    if (prefersReducedMotion()) {
      cards.current.forEach((c, i) => c && gsap.set(c, { ...pose(depthOf(i)), zIndex: z(depthOf(i)) }));
    } else {
      s.busy = true;
      gsap
        .timeline({ onComplete: () => void (s.busy = false) })
        .set(coming, { zIndex: 0 })
        .to(coming, { xPercent: -110, yPercent: 50, rotation: -30, scale: 1, duration: 0.32, ease: 'power2.in' })
        .set(coming, { zIndex: 20 })
        .to(coming, { ...pose(0), duration: 0.45, ease: 'power3.out' })
        .set(coming, { zIndex: z(0) });
      cards.current.forEach((c, i) => {
        if (!c || c === coming) return;
        gsap.set(c, { zIndex: z(depthOf(i)) });
        gsap.to(c, { ...pose(depthOf(i)), duration: 0.55, delay: 0.07, ease: 'power3.out', overwrite: 'auto' });
      });
    }
    setFront(s.front);
    setAnnounce(`Photo ${s.front + 1} of ${N}`);
  }, []);

  // Lay the stack out, then run the autoplay clock while the section is on screen.
  useEffect(() => {
    const section = root.current;
    if (!section) return;
    cards.current.forEach((c, i) => c && gsap.set(c, { ...pose(depthOf(i)), zIndex: z(depthOf(i)) }));
    if (prefersReducedMotion()) return;
    let onScreen = false;
    const io = new IntersectionObserver(([e]) => (onScreen = e.isIntersecting), { rootMargin: '-25% 0px' });
    io.observe(section);
    const tick = (_t: number, dt: number) => {
      const s = st.current;
      if (!onScreen || s.hover || s.focus || s.busy || document.hidden) return;
      s.elapsed += dt / 1000;
      if (s.elapsed >= INTERVAL) next();
    };
    gsap.ticker.add(tick);
    return () => {
      io.disconnect();
      gsap.ticker.remove(tick);
      cards.current.forEach((c) => c && gsap.killTweensOf(c));
    };
  }, [next]);

  // Flick the front print: it follows the pointer, and a long enough throw sends it away.
  useEffect(() => {
    const el = stack.current;
    if (!el) return;
    let drag: { id: number; x0: number; y0: number; dx: number; dy: number; card: HTMLElement } | null = null;
    const onDown = (e: PointerEvent) => {
      const card = cards.current[st.current.front];
      if (!card || st.current.busy || (e.pointerType === 'mouse' && e.button !== 0)) return;
      drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, dx: 0, dy: 0, card };
    };
    const onMove = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      drag.dx = e.clientX - drag.x0;
      drag.dy = e.clientY - drag.y0;
      if (Math.abs(drag.dx) < 6 && Math.abs(drag.dy) < 6) return;
      el.classList.add('is-dragging');
      gsap.set(drag.card, { x: drag.dx, y: drag.dy * 0.6, rotation: pose(0).rotation + drag.dx * 0.06 });
    };
    const onUp = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const { dx, dy, card } = drag;
      drag = null;
      el.classList.remove('is-dragging');
      const dist = Math.hypot(dx, dy);
      if (dist > 70) {
        el.dataset.flicked = '1';
        next(true, dx, dy);
      } else if (dist > 6) {
        el.dataset.flicked = '1';
        gsap.to(card, { x: 0, y: 0, rotation: pose(0).rotation, duration: 0.6, ease: 'back.out(2)' });
      }
    };
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [next]);

  return (
    <section ref={root} className="section awards" id="awards" data-theme="light" aria-labelledby="awards-title">
      <div className="container awards__top">
        <SectionHeading title={awards.heading} id="awards-title" />
      </div>

      <div
        className="awards__stage"
        role="region"
        aria-roledescription="carousel"
        aria-label="Award photos"
        tabIndex={0}
        onPointerEnter={(e) => e.pointerType === 'mouse' && (st.current.hover = true)}
        onPointerLeave={() => (st.current.hover = false)}
        onFocus={() => (st.current.focus = true)}
        onBlur={() => (st.current.focus = false)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            next(true);
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            prev();
          }
        }}
      >
        <div
          ref={stack}
          className="award-stack"
          onClick={() => {
            const el = stack.current;
            if (el?.dataset.flicked) {
              delete el.dataset.flicked;
              return;
            }
            next(true);
          }}
        >
          <ul className="award-stack__list">
            {photos.map((p, i) => (
              <li
                key={p.image}
                ref={(n) => {
                  cards.current[i] = n;
                }}
                className="award-print"
                aria-roledescription="slide"
                aria-label={`Photo ${i + 1} of ${N}`}
                aria-hidden={i === front ? undefined : true}
              >
                <figure className="award-print__photo">
                  <Picture name={p.image} alt={p.alt} sizes="(min-width: 1024px) 340px, 62vw" />
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="awards__controls">
        <button type="button" className="round-btn" onClick={prev} aria-label="Previous award photo">
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <button type="button" className="round-btn" onClick={() => next(true)} aria-label="Next award photo">
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>
      <p className="visually-hidden" aria-live="polite">
        {announce}
      </p>

      <Marquee className="recognitions" duration={40} velocity={false} label="Recognitions">
        {awards.list.map((r) => (
          <div className="recognition" key={r.org + r.title}>
            <div className="recognition__badge">
              <img className="recognition__laurel" src="/images/awards/laurel.png" alt="" width="584" height="332" />
              {r.logo ? (
                <img className={`recognition__logo recognition__logo--${r.logo}`} src={`/images/awards/${r.logo}.png`} alt={r.org} loading="lazy" />
              ) : (
                <span className="recognition__org">{r.org}</span>
              )}
            </div>
            <span className="recognition__name">{r.title}</span>
            <span className="recognition__detail">{r.detail}</span>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
