/*
 * Contact form delivery.
 *
 * No backend or email service is connected yet. Until one is, submissions run
 * in DEMO MODE: the form is checked, but the message is NOT sent anywhere.
 *
 * To connect a backend later, set VITE_CONTACT_API_URL in .env to an endpoint
 * that accepts a JSON POST of { name, mobile, email, subject, message } and
 * returns a 2xx status on success.
 */

const API_URL = import.meta.env.VITE_CONTACT_API_URL || '';

export const CONTACT_DEMO_MODE = !API_URL;

/** Resolves to { delivered: boolean }. Throws if the backend rejects the message. */
export async function submitContactMessage(payload) {
  if (CONTACT_DEMO_MODE) {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return { delivered: false };
  }

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error(`Contact service responded with ${response.status}`);
  return { delivered: true };
}
