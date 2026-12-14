import { site } from '../content/content';

/**
 * Enquiry submission: there is no backend, so the form hands the enquiry to WhatsApp.
 * It opens a chat with KCK's number with every detail already typed in; the visitor taps send.
 */
export type EnquiryPayload = {
  name: string;
  phone: string;
  number_of_guests: string;
  event_location: string;
  service: string;
  event: string;
  event_date?: string;
  message?: string;
};

/** The KCK WhatsApp number in wa.me form, taken from the site's WhatsApp link. */
const WA_NUMBER = site.whatsapp.match(/wa\.me\/(\d+)/)?.[1] ?? '';

function formatDate(iso: string) {
  const [y, m, d] = iso.split('-');
  return y && m && d ? `${d}-${m}-${y}` : iso;
}

export function enquiryText(p: EnquiryPayload) {
  const lines = [
    'Hello KCK Catering, I would like to enquire about an event.',
    '',
    `Name: ${p.name}`,
    `Phone: ${p.phone}`,
    `Occasion: ${p.event}${p.service ? ` (${p.service})` : ''}`,
    `Number of guests: ${p.number_of_guests}`,
    `Event location: ${p.event_location}`,
  ];
  if (p.event_date) lines.push(`Event date: ${formatDate(p.event_date)}`);
  if (p.message) lines.push('', `Message: ${p.message}`);
  return lines.join('\n');
}

/**
 * Opens WhatsApp with the enquiry. Must run straight from the submit click (before any await),
 * or the browser blocks the new tab; if it is blocked anyway, this tab goes to WhatsApp instead.
 */
export async function sendEnquiry(payload: EnquiryPayload): Promise<string> {
  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(enquiryText(payload))}`;
  const win = window.open(url, '_blank', 'noopener');
  if (!win) window.location.href = url;
  return 'WhatsApp has opened with your enquiry. Tap send there and our events team will get back to you shortly.';
}

/** Indian mobile: optional +91 / 91 / 0 prefix, then 10 digits starting 6–9. Spaces and dashes allowed. */
export function isValidIndianPhone(value: string) {
  const digits = value.replace(/[\s-]/g, '');
  return /^(?:\+?91|0)?[6-9]\d{9}$/.test(digits);
}
