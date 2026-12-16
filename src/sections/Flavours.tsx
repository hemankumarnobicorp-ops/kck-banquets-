import { Sentences } from '../components/Sentences';
import { cuisines } from '../content/content';
import { SectionHeading } from '../components/SectionHeading';

/** "A world of flavours": a short centred statement; then the cuisines we serve. */
export function Cuisines() {
  return (
    <section className="section cuisines" id="cuisines" data-theme="light" aria-labelledby="cuisines-title">
      <div className="container cuisines__inner">
        <SectionHeading title={cuisines.heading} accent={cuisines.accent} id="cuisines-title" />
        <p className="lead-text cuisines__body" data-reveal="para">
          <Sentences text={cuisines.body} />
        </p>
        <ul className="cuisines__list" aria-label="Cuisines we serve" data-reveal="fade">
          {cuisines.list.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

