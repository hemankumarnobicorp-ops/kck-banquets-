import { useRef } from 'react';
import { marquee } from '../content/content';
import { useGsap } from '../lib/hooks';
import { MQ, gsap } from '../lib/motion';
import { Marquee } from '../components/Marquee';
import { Picture } from '../components/Picture';

function Row({ words }: { words: { text: string; filled?: boolean }[] }) {
  return (
    <>
      {words.map((w) => (
        <span key={w.text} className="band__item">
          <span className={w.filled ? 'band__word band__word--filled' : 'band__word'}>{w.text}</span>
          <span className="band__star" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </>
  );
}

export function MarqueeBand() {
  const root = useRef<HTMLElement>(null);

  useGsap(root, (mm, el) => {
    mm.add(MQ.motion, () => {
      gsap.fromTo(
        el.querySelector('.band__float'),
        { yPercent: 30, rotate: -4 },
        { yPercent: -30, rotate: 3, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } },
      );
    });
  });

  return (
    <section ref={root} className="band" data-theme="dark" aria-label="Moments rooted in culture, flavour and heartfelt hospitality">
      <div aria-hidden="true">
        <Marquee duration={34} direction={-1}>
          <Row words={marquee.rowA} />
        </Marquee>
        <div className="band__float">
          <Picture name="banquets-3" alt="" sizes="(min-width: 768px) 22vw, 44vw" />
        </div>
        <Marquee duration={38} direction={1}>
          <Row words={marquee.rowB} />
        </Marquee>
      </div>
    </section>
  );
}
