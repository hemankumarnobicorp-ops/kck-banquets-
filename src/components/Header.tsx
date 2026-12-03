import { useCallback, useEffect, useRef, useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { nav, site } from '../content/content';
import { useFocusTrap } from '../lib/hooks';
import { gsap, lockScroll, prefersReducedMotion, scrollState, scrollToHash } from '../lib/motion';
import { Picture } from './Picture';
import { InstagramIcon } from './Icons';
import { Sparkle } from './Ornaments';

function NavLink({ href, label, onNavigate }: { href: string; label: string; onNavigate?: () => void }) {
  return (
    <a
      href={href}
      className="nav-link"
      onClick={(e) => {
        e.preventDefault();
        onNavigate?.();
        scrollToHash(href);
      }}
    >
      {label}
    </a>
  );
}

function Medallion() {
  const ref = useRef<HTMLAnchorElement>(null);

  // Swings gently with scroll velocity, settles back to level.
  useEffect(() => {
    const el = ref.current?.querySelector<HTMLElement>('.medallion__disc');
    if (!el || prefersReducedMotion()) return;
    const rotTo = gsap.quickTo(el, 'rotation', { duration: 0.9, ease: 'power3.out' });
    const tick = () => {
      rotTo(gsap.utils.clamp(-7, 7, scrollState.velocity * 0.5));
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);

  return (
    <a
      ref={ref}
      href="#top"
      className="medallion"
      aria-label="KCK Gourmet Catering, back to top"
      onClick={(e) => {
        e.preventDefault();
        scrollToHash('#top');
      }}
    >
      <span className="medallion__disc">
        <Picture name="kck-gourmet-catering-logo" alt="" sizes="(min-width: 1024px) 92px, 56px" priority />
      </span>
    </a>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 80);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 240);
        last = y;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = useCallback(() => setOpen(false), []);
  useFocusTrap(menuRef, open, close);
  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    document.documentElement.classList.add('menu-open');
    return () => {
      lockScroll(false);
      document.documentElement.classList.remove('menu-open');
    };
  }, [open]);

  const all = [...nav.left, ...nav.right];

  return (
    <>
      <header className={`header ${scrolled ? 'is-scrolled' : ''} ${hidden && !open ? 'is-hidden' : ''}`}>
        <nav className="header__inner" aria-label="Primary">
          <ul className="header__links header__links--left">
            {nav.left.map((l) => (
              <li key={l.href}>
                <NavLink {...l} />
              </li>
            ))}
          </ul>
          <Medallion />
          <ul className="header__links header__links--right">
            {nav.right.map((l) => (
              <li key={l.href}>
                <NavLink {...l} />
              </li>
            ))}
          </ul>
          <button
            type="button"
            className={`burger ${open ? 'is-open' : ''}`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </nav>
      </header>

      <div
        id="mobile-menu"
        ref={menuRef}
        className={`menu ${open ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        aria-hidden={!open}
        data-lenis-prevent
      >
        <button type="button" className="menu__close" aria-label="Close menu" onClick={close}>
          <span />
          <span />
        </button>
        <ul className="menu__links">
          {all.map((l, i) => (
            <li key={l.href} style={{ '--i': i } as React.CSSProperties}>
              <NavLink {...l} onNavigate={close} />
            </li>
          ))}
        </ul>
        <div className="menu__footer">
          <Sparkle size={14} still />
          <a href={site.phone.href}>
            <Phone size={16} aria-hidden="true" /> {site.phone.display}
          </a>
          <a href={`mailto:${site.email}`}>
            <Mail size={16} aria-hidden="true" /> {site.email}
          </a>
          <a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer">
            <MapPin size={16} aria-hidden="true" /> Haddows Road, Nungambakkam
          </a>
          <div className="menu__socials">
            {site.socials.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`KCK Gourmet Catering on ${s.label}`}>
                <InstagramIcon size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
