import { useRef } from 'react';
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { footer, nav, site } from '../content/content';
import { useGsap } from '../lib/hooks';
import { MQ, gsap, scrollToHash } from '../lib/motion';
import { Picture } from '../components/Picture';
import { InstagramIcon } from '../components/Icons';
import { SparkleRule } from '../components/Ornaments';

export function Footer() {
  const root = useRef<HTMLElement>(null);

  useGsap(root, (mm, el) => {
    mm.add(MQ.motion, () => {
      gsap.fromTo(
        el.querySelector('.wordmark__fill'),
        { clipPath: 'inset(0 100% 0 0)' },
        {
          clipPath: 'inset(0 0% 0 0)',
          ease: 'none',
          scrollTrigger: { trigger: el.querySelector('.wordmark'), start: 'top 95%', end: 'bottom 75%', scrub: true },
        },
      );
    });
  });

  const links = [...nav.left, ...nav.right];

  return (
    <footer ref={root} className="footer" data-theme="dark" id="contact">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Picture name="kck-gourmet-catering-logo" alt="KCK Gourmet Catering" sizes="130px" className="footer__logo" />
            <Picture name="kck-logo" alt="Kappa Chakka Kandhari" sizes="180px" className="footer__parent" />
            <p>An extension of the celebrated culinary legacy of Kappa Chakka Kandhari.</p>
          </div>

          <div className="footer__col">
            <h2 className="footer__label">Visit</h2>
            <address>
              {site.address.lines.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </address>
            <a className="text-link text-link--dark" href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer">
              <MapPin size={16} aria-hidden="true" /> Get directions <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="footer__col">
            <h2 className="footer__label">Talk to us</h2>
            {/* TODO: confirm real number — +91 98765 43210 looks like a placeholder. */}
            <a className="footer__contact" href={site.phone.href}>
              <Phone size={16} aria-hidden="true" /> {site.phone.display}
            </a>
            <a className="footer__contact" href={`mailto:${site.email}`}>
              <Mail size={16} aria-hidden="true" /> {site.email}
            </a>
            <div className="footer__socials">
              {site.socials.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`KCK Gourmet Catering on ${s.label}`}>
                  <InstagramIcon size={20} />
                </a>
              ))}
            </div>
          </div>

          <nav className="footer__col" aria-label="Footer">
            <h2 className="footer__label">Explore</h2>
            <ul className="footer__links">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToHash(l.href);
                    }}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="wordmark" aria-hidden="true">
        <span className="wordmark__outline">{footer.wordmark}</span>
        <span className="wordmark__fill">{footer.wordmark}</span>
      </div>

      <div className="container">
        <SparkleRule className="footer__rule" />
        <div className="footer__bar">
          <p>{footer.copyright}</p>
          <ul>
            {footer.legal.map((l) => (
              <li key={l.label}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
          <button type="button" className="round-btn round-btn--dark" onClick={() => scrollToHash('#top')} aria-label="Back to top">
            <ArrowUp size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
