import { useCallback, useEffect, useRef, useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { nav, site } from '../content/content';
import { useFocusTrap } from '../lib/hooks';
import { lockScroll, scrollToHash } from '../lib/motion';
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

/** The KCK Caterers logo, centred at the top; links back to the top of the page. */
function Medallion() {
  return (
    <a
      href="#top"
      className="medallion"
      aria-label="KCK Caterers, back to top"
      onClick={(e) => {
        e.preventDefault();
        scrollToHash('#top');
      }}
    >
      <span className="medallion__logo">
        <Picture name="kck-gourmet-catering-logo" alt="" sizes="(min-width: 1024px) 160px, 102px" priority />
      </span>
    </a>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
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
      <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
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
          {site.addresses.map((a) => (
            <a key={a.city} href={a.mapsUrl} target="_blank" rel="noopener noreferrer">
              <MapPin size={16} aria-hidden="true" /> {a.short}, {a.city}
            </a>
          ))}
          <div className="menu__socials">
            {site.socials.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`KCK Caterers on ${s.label}`}>
                <InstagramIcon size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
