import { useCallback, useEffect, useRef, useState } from 'react';
import { MessageSquareText, X } from 'lucide-react';
import { enquiry, site } from '../content/content';
import { useFocusTrap } from '../lib/hooks';
import { lockScroll } from '../lib/motion';
import { EnquiryForm } from './EnquiryForm';
import { WhatsAppIcon } from './Icons';
import { Sparkle } from './Ornaments';
import { BrandMark } from './BrandMark';

/**
 * Floating contact dock, bottom-right: one frosted-glass bar with a metal rim holding
 * WhatsApp and Quick Enquiry. It waits until the visitor scrolls past the hero (whose own
 * buttons do this job up there), then glides up. While hidden it is inert, so it can't take focus.
 */
export function FloatingActions({ onEnquire }: { onEnquire: () => void }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={`dock ${shown ? 'is-shown' : ''}`} role="group" aria-label="Quick contact" inert={!shown}>
      <a className="dock__item dock__item--wa" href={site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
        <span className="dock__icon">
          <WhatsAppIcon size={18} />
        </span>
        <span className="dock__label">Chat with us</span>
      </a>
      <span className="dock__divider" aria-hidden="true" />
      <button type="button" className="dock__item dock__item--enquire" onClick={onEnquire} aria-haspopup="dialog" aria-label="Quick Enquiry">
        <span className="dock__icon">
          <MessageSquareText size={18} aria-hidden="true" />
        </span>
        <span className="dock__label">Quick Enquiry</span>
      </button>
    </div>
  );
}

/** Slide-over panel holding the same EnquiryForm as the Enquire section. */
export function QuickEnquiry({ open, preset, onClose }: { open: boolean; preset?: string; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const close = useCallback(() => onClose(), [onClose]);
  useFocusTrap(panel, open, close);
  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    return () => lockScroll(false);
  }, [open]);

  return (
    <div className={`slideover ${open ? 'is-open' : ''}`} aria-hidden={!open} inert={!open}>
      <div className="slideover__scrim" onClick={close} />
      <div
        ref={panel}
        className="slideover__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-enquiry-title"
        data-lenis-prevent
      >
        <button type="button" className="slideover__close" onClick={close} aria-label="Close quick enquiry">
          <X size={22} aria-hidden="true" />
        </button>
        <BrandMark />
        <p className="eyebrow eyebrow--dark">
          <Sparkle size={12} still />
          <span>Quick enquiry</span>
        </p>
        <h2 id="quick-enquiry-title" className="display-3">
          Plan your event
        </h2>
        <p className="slideover__sub">{enquiry.sub}</p>
        {open && <EnquiryForm key={preset ?? 'none'} preset={preset} compact />}
      </div>
    </div>
  );
}
