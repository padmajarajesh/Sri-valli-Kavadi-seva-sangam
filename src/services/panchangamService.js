/*
 * Daily Panchangam.
 *
 * Where the values come from:
 *   1. The Sangam's own backend, when VITE_CALENDAR_API_BASE_URL is set:
 *        GET {base}/panchangam?date=YYYY-MM-DD   (see docs/CALENDAR_API.md)
 *   2. Otherwise, calculated in the browser from the positions of the Sun and
 *      Moon (src/services/astro/tamilPanchangam.js). The calculation module
 *      is only downloaded when the calendar is opened.
 * All names are in Tamil; times are 24-hour "HH:mm" in IST.
 */

import { CALENDAR_API_CONFIGURED } from './calendarConfig.js';
import { fetchCalendarJson, isDateKey } from './calendarService.js';

const text = (value) => (typeof value === 'string' && value.trim() ? value.trim() : null);
const textOrNumber = (value) => (typeof value === 'number' ? String(value) : text(value));
const element = (value) =>
  value && text(value.name) ? { name: text(value.name), endTime: text(value.endTime), next: text(value.next) } : null;
const range = (value) => (value && text(value.start) && text(value.end) ? { start: text(value.start), end: text(value.end) } : null);

/** Keep only the documented fields; anything missing becomes null (shown as "—"), never guessed. */
function normalise(raw, dateKey) {
  if (!raw || typeof raw !== 'object') throw new Error('Invalid panchangam response');
  if (raw.date && raw.date !== dateKey) throw new Error('Panchangam response is for a different date');
  const tithi = element(raw.tithi);
  return {
    date: dateKey,
    tamilYear: text(raw.tamilYear),
    tamilMonth: text(raw.tamilMonth),
    tamilDate: textOrNumber(raw.tamilDate),
    tithi: tithi && { ...tithi, paksha: text(raw.tithi.paksha) },
    nakshatra: element(raw.nakshatra),
    yogam: element(raw.yogam),
    karanam: element(raw.karanam),
    sunrise: text(raw.sunrise),
    sunset: text(raw.sunset),
    rahuKalam: range(raw.rahuKalam),
    yamagandam: range(raw.yamagandam),
    kuligai: range(raw.kuligai),
    soolam: text(raw.soolam),
    parikaram: text(raw.parikaram),
    moonRasi: raw.moonRasi && text(raw.moonRasi.name) ? { id: text(raw.moonRasi.id), ...element(raw.moonRasi) } : null,
    chandrashtamam:
      raw.chandrashtamam && text(raw.chandrashtamam.name)
        ? { id: text(raw.chandrashtamam.id), ...element(raw.chandrashtamam) }
        : null,
    source: { name: text(raw.source?.name), attribution: text(raw.source?.attribution) },
  };
}

export async function getDailyPanchangam(dateKey, { signal } = {}) {
  if (!isDateKey(dateKey)) throw new Error('Invalid date');
  if (CALENDAR_API_CONFIGURED) {
    return normalise(await fetchCalendarJson('/panchangam', { date: dateKey }, { signal }), dateKey);
  }
  const { calculatePanchangam } = await import('./astro/tamilPanchangam.js');
  return normalise(calculatePanchangam(dateKey), dateKey);
}
