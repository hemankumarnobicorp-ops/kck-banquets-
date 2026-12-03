import { useEffect, useRef, type ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { gsap, isFinePointer, prefersReducedMotion, scrollToHash } from '../lib/motion';

type Common = {
  children: ReactNode;
  variant?: 'primary' | 'ghost' | 'link';
  icon?: ReactNode | null;
  className?: string;
  magnetic?: boolean;
};

type AsLink = Common & { href: string; onClick?: never; type?: never; disabled?: never; external?: boolean };
type AsButton = Common & { href?: never; onClick?: () => void; type?: 'button' | 'submit'; disabled?: boolean; external?: never };

/** Pill CTA with a sliding arrow and (desktop, fine pointer) magnetic pull toward the cursor. */
export function MagneticButton(props: AsLink | AsButton) {
  const { children, variant = 'primary', icon, className = '', magnetic = variant === 'primary' } = props;
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !magnetic || !isFinePointer() || prefersReducedMotion()) return;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.28);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.36);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      gsap.set(el, { clearProps: 'transform' });
    };
  }, [magnetic]);

  const glyph = icon === undefined ? <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" /> : icon;
  const inner = (
    <>
      <span className="btn__label">{children}</span>
      {glyph && <span className="btn__icon">{glyph}</span>}
    </>
  );
  const cls = `btn btn--${variant} ${className}`;

  if ('href' in props && props.href) {
    const { href, external } = props;
    const isHash = href.startsWith('#');
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        className={cls}
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onClick={
          isHash
            ? (e) => {
                e.preventDefault();
                scrollToHash(href);
              }
            : undefined
        }
      >
        {inner}
      </a>
    );
  }
  const { onClick, type = 'button', disabled } = props as AsButton;
  return (
    <button ref={ref as React.RefObject<HTMLButtonElement>} className={cls} type={type} onClick={onClick} disabled={disabled}>
      {inner}
    </button>
  );
}
