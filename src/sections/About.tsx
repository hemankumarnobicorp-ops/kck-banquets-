import { about } from '../content/content';
import { ArchImage, KolamDivider, Frame, Sparkle } from '../components/Ornaments';
import { BrandMark } from '../components/BrandMark';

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
          <ArchImage name="chef" alt={about.imageAlt} shape="temple" sizes="(min-width: 1024px) 40vw, 90vw" className="about__arch" />
          <Sparkle size={28} className="about__spark" />
        </div>
        <div className="about__copy">
          <BrandMark />
          <p className="eyebrow eyebrow--light" data-reveal="fade">
            <Sparkle size={12} still />
            <span>{about.eyebrow}</span>
          </p>
          <h2 id="about-title" className="display-2" data-reveal="lines">
            {about.heading}
          </h2>
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 20)} className="lead-text" data-reveal="para">
              {p}
            </p>
          ))}
        </div>
      </div>
      <div className="container about__quote-wrap">
        <Frame as="figure" className="about__quote">
          <blockquote>
            <p data-reveal="lines">{about.quote}</p>
          </blockquote>
        </Frame>
        <KolamDivider className="about__kolam" />
      </div>
    </section>
  );
}
