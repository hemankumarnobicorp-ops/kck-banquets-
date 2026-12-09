import { cuisines, kerala } from '../content/content';
import { Picture } from '../components/Picture';
import { SectionHeading } from '../components/SectionHeading';

/** "A world of flavours": a short centred statement; the cuisine list follows once confirmed. */
export function Cuisines() {
  return (
    <section className="section cuisines" id="cuisines" data-theme="light" aria-labelledby="cuisines-title">
      <div className="container cuisines__inner">
        <SectionHeading title={cuisines.heading} accent={cuisines.accent} id="cuisines-title" />
        <p className="lead-text cuisines__body" data-reveal="para">
          {cuisines.body}
        </p>
      </div>
    </section>
  );
}

/** "Rooted in Kerala": the signature section, burgundy, with a photo beside the copy. */
export function Kerala() {
  return (
    <section className="section kerala" id="kerala" data-theme="dark" aria-labelledby="kerala-title">
      <div className="container kerala__grid">
        <div className="kerala__copy">
          <SectionHeading eyebrow={kerala.eyebrow} title={kerala.heading} accent={kerala.accent} id="kerala-title" align="left" />
          {kerala.paragraphs.map((p) => (
            <p key={p.slice(0, 20)} className="lead-text kerala__text" data-reveal="para">
              {p}
            </p>
          ))}
        </div>
        <div className="kerala__media">
          <Picture name={kerala.image} alt={kerala.imageAlt} sizes="(min-width: 1024px) 45vw, 90vw" />
        </div>
      </div>
    </section>
  );
}
