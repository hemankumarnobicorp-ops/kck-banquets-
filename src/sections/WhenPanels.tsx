import { useRef } from 'react';
import { whenPanels } from '../content/content';
import { useGsap } from '../lib/hooks';
import { MQ, SplitText, gsap } from '../lib/motion';
import { ArchImage, Frame, Sparkle } from '../components/Ornaments';

export function WhenPanels() {
  const root = useRef<HTMLElement>(null);

  useGsap(root, (mm, el) => {
    mm.add(MQ.motion, () => {
      const splits: SplitText[] = [];
      el.querySelectorAll<HTMLElement>('.when__text').forEach((p) => {
        const s = SplitText.create(p, { type: 'words', wordsClass: 'when__word' });
        splits.push(s);
        // Words light up one by one as the panel scrolls through the viewport.
        gsap.fromTo(
          s.words,
          { opacity: 0.14 },
          {
            opacity: 1,
            ease: 'none',
            stagger: 0.1,
            scrollTrigger: { trigger: p, start: 'top 80%', end: 'bottom 45%', scrub: true },
          },
        );
      });
      return () => splits.forEach((s) => s.revert());
    });
  });

  return (
    <section ref={root} className="section when" data-theme="light" aria-labelledby="when-title">
      <div className="container">
        <p className="eyebrow eyebrow--dark when__eyebrow" data-reveal="fade">
          <Sparkle size={12} still />
          <span id="when-title">{whenPanels.eyebrow}</span>
        </p>
        <div className="when__list">
          {whenPanels.panels.map((p, i) => (
            <Frame as="article" key={p.image} className={`when__panel ${i % 2 ? 'when__panel--flip' : ''}`}>
              <ArchImage name={p.image} alt={p.alt} shape={i === 1 ? 'arch' : 'temple'} sizes="(min-width: 1024px) 28vw, 70vw" className="when__arch" />
              <p className="when__text">{p.text}</p>
            </Frame>
          ))}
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
