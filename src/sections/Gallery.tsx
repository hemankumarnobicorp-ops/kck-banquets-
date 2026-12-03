import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { gallery } from '../content/content';
import { Picture } from '../components/Picture';
import { SectionHeading } from '../components/SectionHeading';
import { getLenis, gsap, prefersReducedMotion } from '../lib/motion';

const GalleryLightbox = lazy(() => import('../components/GalleryLightbox'));

/*
 * The gallery as a 3D deck of photo cards. The section is tall and its inner stage is
 * position: sticky, so the deck stays on screen while the page scrolls through it (no JS pinning,
 * so every other section keeps its true position). Scroll progress maps straight onto the deck:
 * the front card tips forward and falls away as the next comes up, at the visitor's own pace,
 * and when scrolling stops the deck settles on the nearest card.
 */
const photos = gallery.images;
const N = photos.length;
const SETTLE_AFTER = 0.18; // seconds of no scrolling before the deck settles on the nearest card
const pad = (n: number) => String(n).padStart(2, '0');
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export function Gallery() {
  const [lightbox, setLightbox] = useState(-1);
  const [front, setFront] = useState(0);
  const [started, setStarted] = useState(false);
  const root = useRef<HTMLElement>(null);
  const cardEls = useRef<(HTMLButtonElement | null)[]>([]);
  const shown = useRef(0); // the deck position currently drawn, eased towards the scroll position

  /** Page scroll position (px) at which card i is at the front. */
  const scrollFor = useCallback((i: number) => {
    const section = root.current;
    if (!section) return 0;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const travel = section.offsetHeight - window.innerHeight;
    return top + (travel * i) / (N - 1);
  }, []);

  const goTo = useCallback(
    (i: number) => {
      const y = scrollFor(clamp(i, 0, N - 1));
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(y, { duration: prefersReducedMotion() ? 0 : 0.9 });
      else window.scrollTo({ top: y, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    },
    [scrollFor],
  );

  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const reduce = prefersReducedMotion();
    let lastY = window.scrollY;
    let lastMove = 0;
    let settled = true;
    let cardH = 300;

    const measure = () => {
      cardH = cardEls.current[0]?.offsetHeight ?? 300;
    };
    measure();
    window.addEventListener('resize', measure);

    /** Where the scroll says the deck should be: 0 = first card in front, N-1 = last. */
    const target = () => {
      const rect = section.getBoundingClientRect();
      const travel = section.offsetHeight - window.innerHeight;
      return travel > 0 ? clamp(-rect.top / travel, 0, 1) * (N - 1) : 0;
    };

    const draw = (p: number) => {
      cardEls.current.forEach((card, i) => {
        if (!card) return;
        const d = i - p; // < 0: already flipped away; 0: front; > 0: waiting behind
        let t: string;
        let opacity = 1;
        let dim = 0;
        if (d < 0) {
          // Tips forward towards the viewer and drops out of the deck.
          const f = Math.min(-d, 1);
          t = `translate3d(0, ${(f * cardH * 0.62).toFixed(1)}px, ${(f * 140).toFixed(1)}px) rotateX(${(-f * 78).toFixed(2)}deg)`;
          opacity = 1 - f * f;
        } else {
          // Stacked behind: each card a step higher and further back.
          const step = Math.min(d, 9);
          t = `translate3d(0, ${(-step * cardH * 0.055).toFixed(1)}px, ${(-step * 60).toFixed(1)}px)`;
          opacity = d > 7 ? 0 : d > 6 ? 7 - d : 1;
          dim = Math.min(d / 6, 1);
        }
        card.style.transform = t;
        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = String(d < 0 ? 200 : 100 - Math.round(d * 10));
        card.style.visibility = opacity <= 0.01 ? 'hidden' : 'visible';
        card.style.setProperty('--dim', dim.toFixed(3));
      });
      const best = clamp(Math.round(p), 0, N - 1);
      cardEls.current.forEach((card, i) => {
        if (!card) return;
        card.classList.toggle('is-front', i === best);
        card.tabIndex = i === best ? 0 : -1;
      });
      setFront((prev) => (prev === best ? prev : best));
      setStarted((prev) => prev || p > 0.15);
    };

    shown.current = target();
    draw(shown.current);

    const tick = (t: number) => {
      const y = window.scrollY;
      if (y !== lastY) {
        lastY = y;
        lastMove = t;
        settled = false;
      }
      // Only work while the section is on (or near) the screen.
      const r = section.getBoundingClientRect();
      if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
      const goal = target();
      // Ease the drawn deck towards the scroll position (instant with reduced motion).
      if (shown.current !== goal) {
        const next = reduce ? goal : shown.current + (goal - shown.current) * 0.2;
        shown.current = Math.abs(goal - next) < 0.001 ? goal : next;
        draw(shown.current);
      }
      // Once scrolling stops part-way between two cards, glide to the nearest one.
      if (!settled && t - lastMove > SETTLE_AFTER) {
        settled = true;
        const rect = section.getBoundingClientRect();
        const inside = rect.top <= 1 && rect.bottom >= window.innerHeight - 1;
        const nearest = Math.round(goal);
        if (inside && Math.abs(goal - nearest) > 0.03) goTo(nearest);
      }
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener('resize', measure);
    };
  }, [goTo]);

  const current = photos[front];

  return (
    <section ref={root} className="gallery" id="gallery" data-theme="light" data-tone="mist" aria-labelledby="gallery-title" style={{ '--count': N } as React.CSSProperties}>
      <div className="gallery__sticky">
        <SectionHeading title={gallery.heading} accent={gallery.accent} id="gallery-title" className="gallery__heading" />

        <p className="gallery__caption">
          <span className="gallery__count">
            {pad(front + 1)} / {pad(N)}
          </span>
          <span className="gallery__title">{current.title}</span>
        </p>

        <div className="gallery__deck">
          {photos.map((img, i) => (
            <button
              key={img.image}
              ref={(n) => {
                cardEls.current[i] = n;
              }}
              type="button"
              className="deck-card"
              aria-label={i === front ? `Open photo ${i + 1} of ${N}: ${img.alt}` : `Show photo ${i + 1}: ${img.title}`}
              onClick={() => (i === front ? setLightbox(i) : goTo(i))}
            >
              <Picture name={img.image} alt="" sizes="(min-width: 900px) 640px, 88vw" />
            </button>
          ))}
        </div>

        <ol className="gallery__dots" aria-label="Gallery photos">
          {photos.map((img, i) => (
            <li key={img.image}>
              <button
                type="button"
                className={i === front ? 'is-active' : undefined}
                aria-label={`Show photo ${i + 1}: ${img.title}`}
                aria-current={i === front ? 'true' : undefined}
                onClick={() => goTo(i)}
              />
            </li>
          ))}
        </ol>

        <p className={`gallery__hint ${started ? 'is-hidden' : ''}`} aria-hidden="true">
          Scroll to flip through
        </p>
      </div>

      {lightbox >= 0 && (
        <Suspense fallback={null}>
          <GalleryLightbox index={lightbox} onClose={() => setLightbox(-1)} />
        </Suspense>
      )}
    </section>
  );
}
