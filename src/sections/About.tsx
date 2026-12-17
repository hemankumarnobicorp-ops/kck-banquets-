import { sentences } from '../lib/text';
import { about } from '../content/content';
import { KolamDivider, Sparkle } from '../components/Ornaments';
import { Picture } from '../components/Picture';

export function About() {
  return (
    <section className="section about" id="about" data-theme="light" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__media">
          <svg className="about__outline" viewBox="0 0 100 125" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path
              vectorEffect="non-scaling-stroke"
              d="M0 0H100V125H0Z"
            />
          </svg>
          <div className="about__mosaic">
            {about.mosaic.map((m) => (
              <div key={m.name} className="about__tile" style={{ gridArea: m.area }}>
                <Picture name={m.name} alt={m.alt} sizes="(min-width: 1024px) 20vw, 45vw" />
              </div>
            ))}
          </div>
          <Sparkle size={28} className="about__spark" />
        </div>
        <div className="about__copy">
          <h2 id="about-title" className="display-2" data-reveal="lines">
            {about.heading}
          </h2>
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 20)} className="lead-text" data-reveal="para">
              {sentences(p).map((line) => (
                <span key={line} className={line.startsWith('§') ? 'sentence sentence--new' : 'sentence'}>
                  {line.replace(/^§/, '')}
                </span>
              ))}
            </p>
          ))}
        </div>
      </div>
      <div className="container about__quote-wrap">
        <KolamDivider className="about__kolam" />
      </div>
    </section>
  );
}
