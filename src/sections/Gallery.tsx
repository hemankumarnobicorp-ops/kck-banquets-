import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { gallery } from '../content/content';
import { Picture } from '../components/Picture';
import { SectionHeading } from '../components/SectionHeading';
import { gsap, prefersReducedMotion } from '../lib/motion';

const GalleryLightbox = lazy(() => import('../components/GalleryLightbox'));

/*
 * The gallery as a turning wheel of photo cards. Cards sit on a large circle whose centre is
 * off-screen to the left; each card is tilted along the curve, the front card sits level and
 * brightest. The wheel drifts slowly on its own, follows the page scroll while on screen (at your
 * pace, settling on the nearest photo when you stop), and can be stepped with the buttons or dragged.
 */
const STEP = 11; // degrees between neighbouring cards
const COPIES = 2; // the set repeats so the wheel is always full; the loop seam stays off-screen
const photos = gallery.images;
const cards = Array.from({ length: COPIES }, (_, copy) => photos.map((img, i) => ({ img, i, copy }))).flat();
const SPAN = STEP * cards.length;
const IDLE_SPEED = 1.1; // degrees per second: about one card every 10 seconds
const SCROLL_DEG_PER_PX = 0.035; // page scroll turns the wheel 1:1 with your pace: ~one photo per 315px
const SETTLE_AFTER = 0.22; // seconds of no scrolling before the nearest photo glides to the front

const wrap = (a: number) => ((((a + SPAN / 2) % SPAN) + SPAN) % SPAN) - SPAN / 2;
const pad = (n: number) => String(n).padStart(2, '0');

export function Gallery() {
  const [lightbox, setLightbox] = useState(-1);
  const [front, setFront] = useState(0);
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const cardEls = useRef<(HTMLButtonElement | null)[]>([]);
  // Wheel rotation in degrees = idle drift + scroll + user (buttons, drag, focus).
  const rot = useRef({ idle: 0, scroll: 0, user: 0 });
  const paused = useRef(false);
  const frontRef = useRef(0);
  const dragged = useRef(false);

  const total = () => rot.current.idle + rot.current.scroll + rot.current.user;
  const angleOf = (k: number) => wrap(k * STEP - total());

  /** Turn the wheel so card k sits at the front. */
  const bringToFront = useCallback((k: number) => {
    const delta = angleOf(k);
    gsap.to(rot.current, { user: rot.current.user + delta, duration: prefersReducedMotion() ? 0 : 1.3, ease: 'power3.inOut', overwrite: 'auto' });
  }, []);

  const frontCard = () => {
    let best = 0;
    let bestA = Infinity;
    cards.forEach((_, k) => {
      const a = Math.abs(angleOf(k));
      if (a < bestA) {
        bestA = a;
        best = k;
      }
    });
    return best;
  };
  const step = (dir: 1 | -1) => bringToFront((frontCard() + dir + cards.length) % cards.length);

  // Geometry from the stage size, then a per-frame layout of every card.
  useLayoutEffect(() => {
    const el = stage.current;
    const section = root.current;
    if (!el || !section) return;
    const geo = { r: 800, cx: 0 };

    const measure = () => {
      const w = el.clientWidth;
      // Same test as the CSS breakpoint (the viewport, scrollbar included), so JS and CSS always agree.
      const desktop = window.matchMedia('(min-width: 1024px)').matches;
      const cardW = desktop ? Math.min(520, w * 0.33) : Math.min(340, w * 0.74);
      // Desktop: keep the whole curve clear of the heading block on the left, whatever the width.
      const intro = section.querySelector<HTMLElement>('.gallery__intro');
      const introRight = intro ? intro.getBoundingClientRect().right - el.getBoundingClientRect().left : 0;
      const frontLeft = desktop ? Math.max(w * 0.42, introRight + 70 + w * 0.08) : (w - cardW) / 2 - w * 0.04;
      geo.r = desktop ? w * 0.62 : w * 1.15;
      geo.cx = frontLeft - geo.r;
      el.style.setProperty('--card-w', `${cardW}px`);
      el.style.setProperty('--cx', `${geo.cx}px`);
    };

    const layout = () => {
      let best = 0;
      let bestA = Infinity;
      cardEls.current.forEach((card, k) => {
        if (!card) return;
        const a = angleOf(k);
        const abs = Math.abs(a);
        if (abs < bestA) {
          bestA = abs;
          best = k;
        }
        const s = 1 - Math.min(abs, 40) * 0.0032;
        card.style.transform = `rotate(${a.toFixed(3)}deg) translateX(${geo.r.toFixed(1)}px) scale(${s.toFixed(4)})`;
        card.style.zIndex = String(1000 - Math.round(abs * 10));
        card.style.setProperty('--dim', Math.min(abs / 34, 1).toFixed(3));
        card.style.visibility = abs > 75 ? 'hidden' : 'visible';
      });
      cardEls.current.forEach((card, k) => card?.classList.toggle('is-front', k === best));
      if (best !== frontRef.current) {
        frontRef.current = best;
        setFront(best % photos.length);
      }
    };

    measure();
    layout();

    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(section);

    const reduce = prefersReducedMotion();
    let lastY = window.scrollY;
    let lastScroll = 0;
    let settled = true;
    let restUntil = 0;
    const tick = (t: number, dt: number) => {
      // Follow the page scroll while the section is on screen: slow scroll, slow turn; fast, fast.
      const y = window.scrollY;
      const dy = Math.max(-160, Math.min(160, y - lastY));
      lastY = y;
      if (!reduce && visible && dy !== 0) {
        rot.current.scroll += dy * SCROLL_DEG_PER_PX;
        lastScroll = t;
        settled = false;
      }
      if (!settled && t - lastScroll > SETTLE_AFTER) {
        settled = true;
        restUntil = t + 2.5; // let the settled photo rest level before the slow drift resumes
        bringToFront(frontCard());
      }
      if (!reduce && visible && settled && t > restUntil && !paused.current) rot.current.idle += (IDLE_SPEED * dt) / 1000;
      if (visible) layout();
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
      gsap.killTweensOf(rot.current);
    };
  }, []);

  // Mouse drag turns the wheel; release settles the nearest card at the front.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    let startY = 0;
    let startUser = 0;
    let down = false;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true;
      dragged.current = false;
      startY = e.clientY;
      startUser = rot.current.user;
      gsap.killTweensOf(rot.current);
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dy = e.clientY - startY;
      if (Math.abs(dy) > 6) dragged.current = true;
      rot.current.user = startUser - dy * 0.05;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      if (dragged.current) bringToFront(frontCard());
    };
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [bringToFront]);

  useEffect(() => {
    paused.current = lightbox >= 0;
  }, [lightbox]);

  const current = photos[front];

  return (
    <section ref={root} className="gallery" id="gallery" data-theme="dark" aria-labelledby="gallery-title">
      <div
        ref={stage}
        className="gallery__stage"
        onPointerEnter={(e) => e.pointerType === 'mouse' && (paused.current = true)}
        onPointerLeave={() => (paused.current = lightbox >= 0)}
      >
        {cards.map(({ img, i, copy }, k) => (
          <button
            key={`${img.image}-${copy}`}
            ref={(n) => {
              cardEls.current[k] = n;
            }}
            type="button"
            className="wheel-card"
            tabIndex={copy === 0 ? 0 : -1}
            aria-hidden={copy === 0 ? undefined : true}
            aria-label={`Open photo ${i + 1} of ${photos.length}: ${img.alt}`}
            onFocus={() => bringToFront(k)}
            onClick={(e) => {
              if (dragged.current) {
                e.preventDefault();
                dragged.current = false;
                return;
              }
              setLightbox(i);
            }}
          >
            <Picture name={img.image} alt="" sizes="(min-width: 1024px) 34vw, 74vw" />
          </button>
        ))}
      </div>

      <div className="gallery__intro">
        <SectionHeading title={gallery.heading} accent={gallery.accent} id="gallery-title" className="gallery__heading" />
        <div className="gallery__meta">
          <p className="gallery__count" aria-hidden="true">
            <span>{pad(front + 1)}</span> / {pad(photos.length)}
          </p>
          <p className="gallery__caption">{current.alt}</p>
          <div className="gallery__controls">
            <button type="button" className="round-btn round-btn--dark" onClick={() => step(-1)} aria-label="Previous photo">
              <ChevronUp size={20} aria-hidden="true" />
            </button>
            <button type="button" className="round-btn round-btn--dark" onClick={() => step(1)} aria-label="Next photo">
              <ChevronDown size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {lightbox >= 0 && (
        <Suspense fallback={null}>
          <GalleryLightbox index={lightbox} onClose={() => setLightbox(-1)} />
        </Suspense>
      )}
    </section>
  );
}
