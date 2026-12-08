import { useId, useState } from 'react';
import { faq } from '../content/content';
import { SectionHeading } from '../components/SectionHeading';

function FaqCard({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <li className={`faq-card ${open ? 'is-open' : ''}`}>
      <h3 className="faq-card__heading">
        <button type="button" id={`${id}-q`} aria-expanded={open} aria-controls={`${id}-a`} onClick={() => setOpen((o) => !o)}>
          <span className="faq-card__q">{q}</span>
          <span className="faq-card__icon" aria-hidden="true" />
        </button>
      </h3>
      <div className="faq-card__panel" id={`${id}-a`} role="region" aria-labelledby={`${id}-q`} inert={!open}>
        <div>
          <p>{a}</p>
        </div>
      </div>
    </li>
  );
}

export function Faq() {
  const half = Math.ceil(faq.items.length / 2);
  const cols = [faq.items.slice(0, half), faq.items.slice(half)];
  return (
    <section className="section faq" id="faq" data-theme="light" data-tone="linen" aria-labelledby="faq-title">
      <div className="container">
        <SectionHeading eyebrow={faq.eyebrow} title={faq.heading} id="faq-title" />
        <div className="faq__grid" data-reveal="stagger">
          {cols.map((col, c) => (
            <ul key={c} className="faq__col">
              {col.map((it) => (
                <FaqCard key={it.q} q={it.q} a={it.a} />
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
