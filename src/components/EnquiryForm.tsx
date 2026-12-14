import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, LoaderCircle } from 'lucide-react';
import { enquiry, locationStates, serviceGroups } from '../content/content';
import { isValidIndianPhone, sendEnquiry } from '../lib/enquiry';
import { MagneticButton } from './MagneticButton';
import { Sparkle } from './Ornaments';

type Values = {
  name: string;
  phone: string;
  guests: string;
  location: string;
  service: string; // "Group::Option"
  date: string;
  message: string;
};
type Field = keyof Values;

const empty: Values = { name: '', phone: '', guests: '', location: '', service: '', date: '', message: '' };

function validate(v: Values): Partial<Record<Field, string>> {
  const e: Partial<Record<Field, string>> = {};
  if (!v.name.trim()) e.name = 'Enter your name.';
  if (!v.phone.trim()) e.phone = 'Enter your phone number.';
  else if (!isValidIndianPhone(v.phone)) e.phone = 'Enter a 10-digit Indian mobile number, e.g. 98765 43210.';
  if (!v.guests.trim()) e.guests = 'Enter the approximate number of guests.';
  else if (!/^\d+$/.test(v.guests.trim()) || Number(v.guests) < 1) e.guests = 'Enter a whole number of guests.';
  if (!v.location.trim()) e.location = 'Choose the state, or type where the event will be held.';
  if (!v.service) e.service = 'Choose the occasion you’re planning.';
  return e;
}

/** Dropdown value that swaps the state list for a typing box. */
const OTHER = '__other__';

/** Shared enquiry form: used in the Enquire section and the Quick Enquiry slide-over. */
export function EnquiryForm({ preset, compact = false, onSent }: { preset?: string; compact?: boolean; onSent?: () => void }) {
  const uid = useId();
  const id = (f: string) => `${uid}-${f}`;
  const [values, setValues] = useState<Values>({ ...empty, service: preset ?? '' });
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [serverMsg, setServerMsg] = useState('');
  const [typingPlace, setTypingPlace] = useState(false); // "Type another state" chosen
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (preset) setValues((v) => ({ ...v, service: preset }));
  }, [preset]);

  const errors = useMemo(() => validate(values), [values]);
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const set = (f: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [f]: e.target.value }));
  const blur = (f: Field) => () => setTouched((t) => ({ ...t, [f]: true }));
  const showErr = (f: Field) => (touched[f] ? errors[f] : undefined);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setTouched({ name: true, phone: true, guests: true, location: true, service: true });
    const firstInvalid = (['name', 'phone', 'guests', 'location', 'service'] as Field[]).find((f) => errors[f]);
    if (firstInvalid) {
      document.getElementById(id(firstInvalid))?.focus();
      return;
    }
    // Bot trap: people never see the "company" box, scripts fill every field. Pretend it worked.
    const trap = formRef.current?.elements.namedItem('company') as HTMLInputElement | null;
    if (trap?.value) {
      setStatus('sent');
      return;
    }
    const [service, event] = values.service.split('::');
    setStatus('sending');
    setServerMsg('');
    try {
      const msg = await sendEnquiry({
        name: values.name.trim(),
        phone: values.phone.trim(),
        number_of_guests: values.guests.trim(),
        event_location: values.location.trim(),
        service,
        event,
        ...(values.date ? { event_date: values.date } : {}),
        ...(values.message.trim() ? { message: values.message.trim() } : {}),
      });
      setServerMsg(msg);
      setStatus('sent');
      setValues({ ...empty });
      setTypingPlace(false);
      setTouched({});
      onSent?.();
      requestAnimationFrame(() => successRef.current?.focus());
    } catch (err) {
      setServerMsg(err instanceof Error ? err.message : 'Failed to submit enquiry. Please try again.');
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className="form-success" ref={successRef} tabIndex={-1} role="status">
        <div className="form-success__burst" aria-hidden="true">
          {Array.from({ length: 14 }, (_, i) => (
            <span key={i} style={{ '--i': i } as React.CSSProperties}>
              <Sparkle size={10 + (i % 3) * 4} still />
            </span>
          ))}
        </div>
        <svg className="form-success__check" viewBox="0 0 52 52" aria-hidden="true">
          <circle cx="26" cy="26" r="24" pathLength={1} />
          <path d="M15 27l7 7 15-16" pathLength={1} />
        </svg>
        <h3 className="display-3">{enquiry.successTitle}</h3>
        <p>{serverMsg || enquiry.successBody}</p>
        <button type="button" className="text-link" onClick={() => setStatus('idle')}>
          Send another enquiry
        </button>
      </div>
    );
  }

  const fieldProps = (f: Field) => ({
    id: id(f),
    name: f,
    value: values[f],
    onChange: set(f),
    onBlur: blur(f),
    'aria-invalid': showErr(f) ? true : undefined,
    'aria-describedby': showErr(f) ? id(`${f}-err`) : undefined,
  });

  const err = (f: Field) =>
    showErr(f) ? (
      <p className="field__error" id={id(`${f}-err`)}>
        {showErr(f)}
      </p>
    ) : null;

  return (
    <form ref={formRef} className={`form ${compact ? 'form--compact' : ''}`} onSubmit={onSubmit} noValidate>
      <div className="form__trap" aria-hidden="true">
        <label htmlFor={id('company')}>Leave this empty</label>
        <input id={id('company')} name="company" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <div className="form__grid">
        <div className="field">
          <label htmlFor={id('name')}>
            Name <span aria-hidden="true">*</span>
          </label>
          <input {...fieldProps('name')} type="text" autoComplete="name" required data-autofocus={compact ? '' : undefined} />
          {err('name')}
        </div>
        <div className="field">
          <label htmlFor={id('phone')}>
            Phone Number <span aria-hidden="true">*</span>
          </label>
          <input {...fieldProps('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" required />
          {err('phone')}
        </div>
        <div className="field">
          <label htmlFor={id('guests')}>
            Number of Guests (pax) <span aria-hidden="true">*</span>
          </label>
          <input {...fieldProps('guests')} type="number" inputMode="numeric" min={1} step={1} required />
          {err('guests')}
        </div>
        <div className="field">
          <label htmlFor={id('place')}>
            Event Location <span aria-hidden="true">*</span>
          </label>
          <div className="select">
            <select
              id={id('place')}
              value={typingPlace ? OTHER : values.location}
              onChange={(e) => {
                const other = e.target.value === OTHER;
                setTypingPlace(other);
                setValues((v) => ({ ...v, location: other ? '' : e.target.value }));
                if (other) requestAnimationFrame(() => document.getElementById(id('location'))?.focus());
              }}
              onBlur={blur('location')}
              aria-invalid={showErr('location') && !typingPlace ? true : undefined}
              aria-describedby={showErr('location') && !typingPlace ? id('location-err') : undefined}
              required
            >
              <option value="" disabled>
                Choose a state
              </option>
              {locationStates.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
              <option value={OTHER}>Other state (type it)</option>
            </select>
          </div>
          {typingPlace && (
            <input
              {...fieldProps('location')}
              type="text"
              autoComplete="address-level1"
              placeholder="Type your state, e.g. West Bengal"
              aria-label="Type the state where the event will be held"
              className="place__type"
            />
          )}
          {err('location')}
        </div>
        <div className="field field--full">
          <label htmlFor={id('service')}>
            Select Service <span aria-hidden="true">*</span>
          </label>
          <div className="select">
            <select {...fieldProps('service')} required>
              <option value="" disabled>
                Choose an occasion
              </option>
              {serviceGroups.map((g) => (
                <optgroup key={g.group} label={g.group}>
                  {g.options.map((o) => (
                    <option key={o} value={`${g.group}::${o}`}>
                      {o}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
          {err('service')}
        </div>
        <div className="field">
          <label htmlFor={id('date')}>
            Event Date <span className="field__optional">(optional)</span>
          </label>
          <input {...fieldProps('date')} type="date" min={today} />
        </div>
        <div className={`field ${compact ? 'field--full' : ''}`}>
          <label htmlFor={id('message')}>
            Message <span className="field__optional">(optional)</span>
          </label>
          <textarea {...fieldProps('message')} rows={compact ? 3 : 1} />
        </div>
      </div>

      <p className="form__required">
        <span aria-hidden="true">*</span> Required
      </p>

      {status === 'error' && (
        <p className="form__error" role="alert">
          {serverMsg}
        </p>
      )}

      <MagneticButton
        type="submit"
        disabled={status === 'sending'}
        icon={status === 'sending' ? <LoaderCircle size={18} className="spin" aria-hidden="true" /> : <ArrowRight size={18} aria-hidden="true" />}
        className="form__submit"
      >
        {status === 'sending' ? 'Opening WhatsApp…' : 'Send on WhatsApp'}
      </MagneticButton>
      <span className="visually-hidden" aria-live="polite">
        {status === 'sending' ? 'Sending your enquiry' : ''}
      </span>
    </form>
  );
}
