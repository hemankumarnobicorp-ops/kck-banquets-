import { useEffect, useRef, type ReactNode } from 'react';
import { whenPanels } from '../content/content';
import { useGsap } from '../lib/hooks';
import { MQ, SplitText, gsap, prefersReducedMotion } from '../lib/motion';
import { Picture } from '../components/Picture';
import { Sparkle } from '../components/Ornaments';
import { BrandMark } from '../components/BrandMark';

/*
 * "The KCK way" as a hanging wall display: a wooden dowel hung from a nail by a twine loop, with
 * the three "When…" cards hanging beneath it in a chain, joined by short cords through ringed
 * holes. The cards cast soft shadows on a sunlit wall.
 *
 * Motion is a small damped-pendulum simulation: the whole hanging swings from the nail, and each
 * card swings from the one above it, so a push ripples down the chain and settles naturally.
 * A faint breeze keeps it alive; scrolling and moving the pointer across it give it a nudge.
 * With reduced motion it simply hangs still.
 */
const TONES = ['champagne', 'rose', 'taupe'] as const;
const clamp = (v: number, a: number) => Math.max(-a, Math.min(a, v));

export function WhenPanels() {
  const root = useRef<HTMLElement>(null);
  const hang = useRef<HTMLDivElement>(null);
  const nodes = useRef<(HTMLDivElement | null)[]>([]);

  // Words light up one by one as each card scrolls through the viewport.
  useGsap(root, (mm, el) => {
    mm.add(MQ.motion, () => {
      const splits: SplitText[] = [];
      el.querySelectorAll<HTMLElement>('.when__text').forEach((p) => {
        const s = SplitText.create(p, { type: 'words', wordsClass: 'when__word' });
        splits.push(s);
        gsap.fromTo(
          s.words,
          { opacity: 0.18 },
          { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: p, start: 'top 80%', end: 'bottom 45%', scrub: true } },
        );
      });
      return () => splits.forEach((s) => s.revert());
    });
  });

  // Pendulum physics (angles in degrees, time in seconds).
  useEffect(() => {
    const section = root.current;
    const frame = hang.current;
    if (!section || !frame || prefersReducedMotion()) return;
    const n = whenPanels.panels.length;
    const sw = { a: 0, v: 0, acc: 0 }; // the whole hanging, from the nail
    const cards = Array.from({ length: n }, () => ({ a: 0, v: 0, acc: 0 })); // each card, from the one above
    let lastY = window.scrollY;
    let push = 0;

    const onPointer = (e: PointerEvent) => {
      // Brushing across the hanging nudges it the way the pointer travels.
      push += clamp(e.movementX, 40) * 0.05;
    };
    section.addEventListener('pointermove', onPointer);

    const tick = (t: number, dtMs: number) => {
      const y = window.scrollY;
      const dy = clamp(y - lastY, 90);
      lastY = y;
      const r = section.getBoundingClientRect();
      if (r.bottom < -100 || r.top > window.innerHeight + 100) return;
      const dt = Math.min(dtMs / 1000, 1 / 30);

      // A soft, uneven breeze plus kicks from scrolling and the pointer.
      const breeze = 5.2 * Math.sin(t * 0.62) + 2.9 * Math.sin(t * 1.73 + 1.1) + 1.4 * Math.sin(t * 3.1 + 2.3);
      sw.v += dy * 0.02 + push;
      push = 0;

      // The hanging: stiff-ish pendulum from the nail.
      sw.acc = -9 * sw.a - 1.3 * sw.v + breeze;
      sw.v += sw.acc * dt;
      sw.a = clamp(sw.a + sw.v * dt, 6);

      // Each card lags behind whatever it hangs from, then swings back: the ripple down the chain.
      let parentAcc = sw.acc;
      cards.forEach((c) => {
        c.acc = -14 * c.a - 1.7 * c.v - parentAcc * 0.7;
        c.v += c.acc * dt;
        c.a = clamp(c.a + c.v * dt, 8);
        parentAcc = c.acc;
      });

      frame.style.transform = `rotate(${sw.a.toFixed(3)}deg)`;
      nodes.current.forEach((node, i) => {
        if (node) node.style.transform = `rotate(${cards[i].a.toFixed(3)}deg)`;
      });
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      section.removeEventListener('pointermove', onPointer);
    };
  }, []);

  /** Card i, with every card below it nested inside, so each swings from the one above. */
  const renderNode = (i: number): ReactNode => {
    if (i >= whenPanels.panels.length) return null;
    const p = whenPanels.panels[i];
    const last = i === whenPanels.panels.length - 1;
    return (
      <div
        className="hang__node"
        ref={(el) => {
          nodes.current[i] = el;
        }}
      >
        <article className={`hang-card hang-card--${TONES[i % TONES.length]}`}>
          <span className="hang-card__hole hang-card__hole--tl" aria-hidden="true" />
          <span className="hang-card__hole hang-card__hole--tr" aria-hidden="true" />
          {!last && <span className="hang-card__hole hang-card__hole--bl" aria-hidden="true" />}
          {!last && <span className="hang-card__hole hang-card__hole--br" aria-hidden="true" />}
          <div className="hang-card__photo">
            <Picture name={p.image} alt={p.alt} sizes="(min-width: 768px) 240px, 80vw" />
          </div>
          <p className="when__text">{p.text}</p>
        </article>
        {renderNode(i + 1)}
      </div>
    );
  };

  return (
    <section ref={root} className="section when" data-theme="light" aria-labelledby="when-title">
      <div className="when__light" aria-hidden="true" />
      <div className="container when__inner">
        <BrandMark />
        <p className="eyebrow when__eyebrow" data-reveal="fade">
          <Sparkle size={12} still />
          <span id="when-title">{whenPanels.eyebrow}</span>
        </p>

        <div className="hang" ref={hang}>
          <svg className="hang__twine" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path d="M6 40 L50 0 L94 40" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="hang__nail" aria-hidden="true" />
          <div className="hang__rod" aria-hidden="true" />
          {renderNode(0)}
        </div>

        {/*
          TODO (client): count-up stats go here once real figures are supplied, in the style
          "When ___ celebrations create ___ happy guests". Populate whenPanels.stats in content.ts.
          No placeholder numbers are rendered.
        */}
      </div>
    </section>
  );
}
