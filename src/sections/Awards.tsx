import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { awards } from '../content/content';
import { useGsap } from '../lib/hooks';
import { Draggable, MQ, gsap } from '../lib/motion';
import { Picture } from '../components/Picture';
import { SectionHeading } from '../components/SectionHeading';

export function Awards() {
  const root = useRef<HTMLElement>(null);
  const slider = useRef<HTMLDivElement>(null);

  useGsap(root, (mm, el) => {
    // Fine pointer: drag with momentum (InertiaPlugin) on top of native horizontal scroll.
    mm.add(MQ.fine, () => {
      const s = slider.current;
      if (!s) return;
      const [d] = Draggable.create(s, {
        type: 'scrollLeft',
        inertia: true,
        allowNativeTouchScrolling: true,
        edgeResistance: 0.9,
        cursor: 'grab',
        activeCursor: 'grabbing',
        onPress() {
          s.classList.add('is-dragging');
        },
        onRelease() {
          s.classList.remove('is-dragging');
        },
      });
      return () => d.kill();
    });

    // Gentle 3D tilt (max 6°) on hover.
    mm.add(`${MQ.fine} and ${MQ.motion}`, () => {
      const cleanups: (() => void)[] = [];
      el.querySelectorAll<HTMLElement>('.award-card').forEach((card) => {
        const inner = card.querySelector<HTMLElement>('.award-card__tilt')!;
        const rx = gsap.quickTo(inner, 'rotateX', { duration: 0.6, ease: 'power3.out' });
        const ry = gsap.quickTo(inner, 'rotateY', { duration: 0.6, ease: 'power3.out' });
        const move = (e: PointerEvent) => {
          const r = card.getBoundingClientRect();
          ry(((e.clientX - r.left) / r.width - 0.5) * 12);
          rx(-((e.clientY - r.top) / r.height - 0.5) * 12);
        };
        const leave = () => {
          rx(0);
          ry(0);
        };
        card.addEventListener('pointermove', move);
        card.addEventListener('pointerleave', leave);
        cleanups.push(() => {
          card.removeEventListener('pointermove', move);
          card.removeEventListener('pointerleave', leave);
        });
      });
      return () => cleanups.forEach((c) => c());
    });
  });

  const step = (dir: 1 | -1) => {
    const s = slider.current;
    if (!s) return;
    const card = s.querySelector<HTMLElement>('.award-card');
    const amount = card ? card.offsetWidth + 24 : s.clientWidth * 0.8;
    const target = gsap.utils.clamp(0, s.scrollWidth - s.clientWidth, s.scrollLeft + dir * amount);
    gsap.to(s, { scrollLeft: target, duration: window.matchMedia(MQ.reduce).matches ? 0 : 0.9, ease: 'expo.out' });
  };

  return (
    <section ref={root} className="section awards" id="awards" data-theme="light" aria-labelledby="awards-title">
      <div className="container awards__top">
        <SectionHeading eyebrow={awards.eyebrow} title={awards.heading} id="awards-title" />
        <div className="awards__controls">
          <button type="button" className="round-btn" onClick={() => step(-1)} aria-label="Previous award photo">
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button type="button" className="round-btn" onClick={() => step(1)} aria-label="Next award photo">
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={slider}
        className="awards__slider"
        tabIndex={0}
        role="region"
        aria-label="Award photos. Scroll sideways or use the previous and next buttons."
      >
        <ul className="awards__track">
          {awards.photos.map((p) => (
            <li className="award-card" key={p.image}>
              <figure className="award-card__tilt">
                <Picture name={p.image} alt={p.alt} sizes="(min-width: 1024px) 30vw, 78vw" />
              </figure>
            </li>
          ))}
        </ul>
      </div>

      <div className="container">
        <ul className="recognitions" data-reveal="stagger" aria-label="Recognitions">
          {awards.recognitions.map((r) => (
            <li className="recognition" key={r.logo}>
              <span className="logo-mask logo-mask--ink" style={{ '--mask': `url(/images/${r.logo}-360.png)` } as React.CSSProperties} aria-hidden="true" />
              <span className="recognition__name">{r.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
