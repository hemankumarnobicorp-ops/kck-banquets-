/**
 * Enquiry submission. Keeps the exact contract of the previous site:
 *   POST { name, phone, number_of_guests, event_location, service, event }
 *   200 → { message }, error → { detail }
 * `service` is the category (e.g. "Weddings"), `event` the sub-event (e.g. "Sangeet").
 * event_date and message are only sent when the visitor fills them in.
 *
 * TODO: the old site posted to http://localhost:5000/send-enquiry, which only works on the
 * developer's machine. Set VITE_ENQUIRY_ENDPOINT to the deployed backend (see .env.example).
 */
export const ENQUIRY_ENDPOINT: string = import.meta.env.VITE_ENQUIRY_ENDPOINT || 'http://localhost:5000/send-enquiry';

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

export async function sendEnquiry(payload: EnquiryPayload): Promise<string> {
  let res: Response;
  try {
    res = await fetch(ENQUIRY_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error('We couldn’t reach our server. Check your connection and try again, or call us directly.');
  }
  const data = (await res.json().catch(() => ({}))) as { message?: string; detail?: unknown };
  if (!res.ok) {
    throw new Error(typeof data.detail === 'string' ? data.detail : 'Failed to submit enquiry. Please try again.');
  }
  return data.message ?? '';
}

/** Indian mobile: optional +91 / 91 / 0 prefix, then 10 digits starting 6–9. Spaces and dashes allowed. */
export function isValidIndianPhone(value: string) {
  const digits = value.replace(/[\s-]/g, '');
  return /^(?:\+?91|0)?[6-9]\d{9}$/.test(digits);
}
