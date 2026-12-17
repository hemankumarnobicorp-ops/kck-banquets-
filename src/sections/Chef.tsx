import { sentences } from '../lib/text';
import { chef } from '../content/content';
import { ArchImage, Sparkle } from '../components/Ornaments';

export function Chef() {
  return (
    <section className="section about about--chef" id="chef" data-theme="light" aria-labelledby="chef-title">
      <div className="container about__grid">
        <div className="about__media">
          <svg className="about__outline" viewBox="0 0 100 125" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path
              vectorEffect="non-scaling-stroke"
              d="M0 0H100V125H0Z"
            />
          </svg>
          <ArchImage name="chef" alt={chef.imageAlt} shape="temple" sizes="(min-width: 1024px) 40vw, 90vw" className="about__arch" />
          <Sparkle size={28} className="about__spark" />
        </div>
        <div className="about__copy">
          <h2 id="chef-title" className="display-2" data-reveal="lines">
            {chef.heading}
          </h2>
          {chef.paragraphs.map((p) => (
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
    </section>
  );
}
