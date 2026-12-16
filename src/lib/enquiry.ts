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
    'Hello KCK Caterers, I would like to enquire about an event.',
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

/** Minutes before the same browser can open a second enquiry: stops double taps and repeat spam. */
const COOLDOWN_MIN = 3;
const SENT_KEY = 'kck-enquiry-sent';

function minutesSinceLastEnquiry() {
  try {
    const at = Number(localStorage.getItem(SENT_KEY));
    return at ? (Date.now() - at) / 60000 : Infinity;
  } catch {
    return Infinity; // storage blocked (private mode): no limit rather than no enquiries
  }
}

export const RECENT_MESSAGE =
  "You've just sent us an enquiry, so we haven't opened WhatsApp again. Our events team will get back to you shortly.";

/**
 * Opens WhatsApp with the enquiry. Must run straight from the submit click (before any await),
 * or the browser blocks the new tab; if it is blocked anyway, this tab goes to WhatsApp instead.
 * A second enquiry from the same browser within a few minutes is not opened again.
 */
export async function sendEnquiry(payload: EnquiryPayload): Promise<string> {
  if (minutesSinceLastEnquiry() < COOLDOWN_MIN) return RECENT_MESSAGE;
  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(enquiryText(payload))}`;
  // No 'noopener' feature here: with it, window.open always returns null and the fallback would fire too.
  const win = window.open(url, '_blank');
  if (win) win.opener = null;
  else window.location.href = url;
  try {
    localStorage.setItem(SENT_KEY, String(Date.now()));
  } catch {
    /* storage blocked: fine */
  }
  return 'WhatsApp has opened with your enquiry. Tap send there and our events team will get back to you shortly.';
}

/** Indian mobile: optional +91 / 91 / 0 prefix, then 10 digits starting 6–9. Spaces and dashes allowed. */
export function isValidIndianPhone(value: string) {
  const digits = value.replace(/[\s-]/g, '');
  return /^(?:\+?91|0)?[6-9]\d{9}$/.test(digits);
}
