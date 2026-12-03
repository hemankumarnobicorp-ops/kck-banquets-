import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ConciergeBell, Flame, MessagesSquare, NotebookPen } from 'lucide-react';
import { approach } from '../content/content';
import { gsap, prefersReducedMotion } from '../lib/motion';
import { Sparkle } from '../components/Ornaments';
import { Picture } from '../components/Picture';

const icons = { consult: MessagesSquare, menu: NotebookPen, live: Flame, service: ConciergeBell };

/*
 * "A Seamless Approach" as a curved glass carousel: frosted cards stand around the inside of a
 * cylinder, so the front card faces you and its neighbours angle in from both sides. The row
 * follows the page scroll while on screen (at your pace, settling on the nearest card when you stop),
 * steps forward on its own every few seconds (paused on hover, focus, or off screen), and can be
 * moved with the arrows, arrow keys, a swipe, or by clicking a side card. No pinning.
 */
const steps = approach.steps;
const COPIES = 2; // the four steps repeat so both sides of the curve are always filled
const cards = Array.from({ length: COPIES }, (_, copy) => steps.map((s, i) => ({ s, i, copy }))).flat();
const N = cards.length;
const INTERVAL = 4.5; // seconds each step stays at the front
const CARDS_PER_PX = 1 / 360; // page scroll moves the row 1:1 with your pace: one card per 360px
const SETTLE_AFTER = 0.22; // seconds of no scrolling before the nearest card glides to the front
const pad = (n: number) => String(n).padStart(2, '0');
/** Signed distance (in cards) from the front position, wrapped into [-N/2, N/2). */
const rel = (k: number, pos: number) => ((((k - pos + N / 2) % N) + N) % N) - N / 2;

export function Approach() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const cardEls = useRef<(HTMLElement | null)[]>([]);
  const bar = useRef<HTMLSpanElement>(null);
  // Row position in cards = pos (tweened by autoplay, buttons, swipe) + scroll (follows the page).
  const state = useRef({ pos: 0, scroll: 0, elapsed: 0, hover: false, focus: false, visible: false });
  const [front, setFront] = useState(0);
  const [announce, setAnnounce] = useState('');

  const goTo = useCallback((target: number, manual = false) => {
    const st = state.current;
    st.elapsed = 0;
    // Fold any scroll offset into pos so the tween starts from where the row actually is.
    st.pos += st.scroll;
    st.scroll = 0;
    gsap.to(st, { pos: target, duration: prefersReducedMotion() ? 0 : 1.15, ease: 'power3.inOut', overwrite: true });
    if (manual) {
      const s = steps[((Math.round(target) % steps.length) + steps.length) % steps.length];
      setAnnounce(`Step ${steps.indexOf(s) + 1} of ${steps.length}: ${s.title}`);
    }
  }, []);
  const step = useCallback((dir: 1 | -1) => goTo(Math.round(state.current.pos + state.current.scroll) + dir, true), [goTo]);

  useEffect(() => {
    const el = stage.current;
    const section = root.current;
    if (!el || !section) return;
    const geo = { r: 900, p: 1100, stepDeg: 24 };

    const measure = () => {
      const w = el.clientWidth;
      const desktop = window.matchMedia('(min-width: 900px)').matches; // matches the CSS breakpoint
      const cardW = desktop ? Math.min(330, w * 0.26) : Math.min(270, w * 0.7);
      el.style.setProperty('--card-w', `${cardW}px`);
      geo.r = desktop ? Math.max(820, w * 0.62) : w * 1.35;
      geo.p = geo.r * 1.2;
      const gap = desktop ? 70 : 30;
      geo.stepDeg = ((cardW + gap) / geo.r) * (180 / Math.PI);
    };

    const layout = () => {
      const pos = state.current.pos + state.current.scroll;
      let best = 0;
      let bestD = Infinity;
      cardEls.current.forEach((card, k) => {
        if (!card) return;
        const d = rel(k, pos);
        const ad = Math.abs(d);
        if (ad < bestD) {
          bestD = ad;
          best = k;
        }
        const theta = d * geo.stepDeg;
        const rad = (theta * Math.PI) / 180;
        const x = geo.r * Math.sin(rad);
        const z = geo.r * (1 - Math.cos(rad));
        card.style.transform = `perspective(${geo.p.toFixed(0)}px) translate3d(${x.toFixed(1)}px, 0, ${z.toFixed(1)}px) rotateY(${(-theta).toFixed(2)}deg)`;
        card.style.zIndex = String(100 - Math.round(ad * 10));
        card.style.opacity = String(Math.max(0, Math.min(1, 2.6 - ad)).toFixed(3));
        card.style.visibility = ad > 2.6 ? 'hidden' : 'visible';
        card.style.setProperty('--dim', Math.min(ad, 1.5).toFixed(3));
      });
      // Mark the front card only once the search above has finished.
      cardEls.current.forEach((card, k) => card?.classList.toggle('is-front', k === best));
      const f = best % steps.length;
      setFront((prev) => (prev === f ? prev : f));
    };

    measure();
    layout();

    const reduce = prefersReducedMotion();
    let entered = false;
    const io = new IntersectionObserver(
      ([e]) => {
        state.current.visible = e.isIntersecting;
        // First time on screen: the cards fan round into place.
        if (e.isIntersecting && !entered && !reduce) {
          entered = true;
          state.current.pos = -1.6;
          gsap.to(state.current, { pos: 0, duration: 1.8, ease: 'power3.out' });
        }
      },
      { threshold: 0.25 },
    );
    io.observe(section);

    let lastY = window.scrollY;
    let lastScroll = 0;
    let settled = true;
    const tick = (t: number, dt: number) => {
      const st = state.current;
      // Follow the page scroll while the section is on screen: slow scroll, slow move; fast, fast.
      const y = window.scrollY;
      const dy = Math.max(-160, Math.min(160, y - lastY));
      lastY = y;
      if (!st.visible) return;
      if (!reduce && dy !== 0) {
        st.scroll += dy * CARDS_PER_PX;
        st.elapsed = 0;
        lastScroll = t;
        settled = false;
      }
      if (!settled && t - lastScroll > SETTLE_AFTER) {
        settled = true;
        goTo(Math.round(st.pos + st.scroll));
      }
      if (!reduce && settled && !st.hover && !st.focus && !document.hidden) {
        st.elapsed += dt / 1000;
        if (st.elapsed >= INTERVAL) goTo(Math.round(st.pos + st.scroll) + 1);
      }
      if (bar.current) bar.current.style.transform = `scaleX(${reduce ? 1 : Math.min(st.elapsed / INTERVAL, 1).toFixed(4)})`;
      layout();
    };
    gsap.ticker.add(tick);
    const ro = new ResizeObserver(() => {
      measure();
      layout();
    });
    ro.observe(el);

    return () => {
      gsap.ticker.remove(tick);
      io.disconnect();
      ro.disconnect();
      gsap.killTweensOf(state.current);
    };
  }, [goTo]);

  // Swipe or drag sideways to move one step.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    let x0 = 0;
    let y0 = 0;
    let down = false;
    const onDown = (e: PointerEvent) => {
      down = true;
      x0 = e.clientX;
      y0 = e.clientY;
    };
    const onUp = (e: PointerEvent) => {
      if (!down) return;
      down = false;
      const dx = e.clientX - x0;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - y0)) {
        el.dataset.swiped = '1';
        step(dx < 0 ? 1 : -1);
      }
    };
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    return () => {
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, [step]);

  return (
    <section ref={root} className="approach" id="approach" data-theme="dark" aria-labelledby="approach-title">
      <div className="approach__glow" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <div className="container approach__head">
        <p className="eyebrow eyebrow--dark" data-reveal="fade">
          <Sparkle size={12} still />
          <span>{approach.eyebrow}</span>
        </p>
        <h2 id="approach-title" className="display-2" data-reveal="lines">
          {approach.heading}
        </h2>
        <p className="approach__intro" data-reveal="para">
          {approach.intro}
        </p>
      </div>

      <div
        ref={stage}
        className="approach__stage"
        role="region"
        aria-roledescription="carousel"
        aria-label="Our approach in four steps"
        tabIndex={0}
        onPointerEnter={(e) => e.pointerType === 'mouse' && (state.current.hover = true)}
        onPointerLeave={() => (state.current.hover = false)}
        onFocus={() => (state.current.focus = true)}
        onBlur={() => (state.current.focus = false)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            step(1);
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            step(-1);
          }
        }}
      >
        {cards.map(({ s, i, copy }, k) => {
          const Icon = icons[s.icon as keyof typeof icons];
          return (
            <article
              key={`${s.title}-${copy}`}
              ref={(n) => {
                cardEls.current[k] = n;
              }}
              className="glass-card"
              aria-roledescription="slide"
              aria-label={`Step ${i + 1} of ${steps.length}`}
              aria-hidden={copy === 0 ? undefined : true}
              onClick={() => {
                const el = stage.current;
                if (el?.dataset.swiped) {
                  delete el.dataset.swiped;
                  return;
                }
                const now = state.current.pos + state.current.scroll;
                const d = rel(k, now);
                if (Math.abs(d) > 0.5) goTo(Math.round(now + d), true);
              }}
            >
              <div className="glass-card__media">
                <Picture name={s.image} alt={s.imageAlt} sizes="(min-width: 900px) 330px, 70vw" />
                <span className="glass-card__num" aria-hidden="true">
                  {pad(i + 1)}
                </span>
              </div>
              <div className="glass-card__body">
                <div className="glass-card__row">
                  <span className="glass-card__icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.5} />
                  </span>
                  <h3 className="glass-card__title">{s.title}</h3>
                </div>
                <p className="glass-card__text">{s.body}</p>
              </div>
            </article>
          );
        })}
      </div>

      <div className="approach__controls">
        <button type="button" className="round-btn round-btn--dark" onClick={() => step(-1)} aria-label="Previous step">
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <div className="approach__count" aria-hidden="true">
          <span className="approach__count-num">
            <b>{pad(front + 1)}</b> / {pad(steps.length)}
          </span>
          <span className="approach__bar">
            <span ref={bar} />
          </span>
        </div>
        <button type="button" className="round-btn round-btn--dark" onClick={() => step(1)} aria-label="Next step">
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>
      <p className="visually-hidden" aria-live="polite">
        {announce}
      </p>
    </section>
  );
}
