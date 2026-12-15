/*
 * Daily Rasi Palan (prediction text) for all twelve Rasis.
 *
 * Prediction text is an astrologer's interpretation: it cannot be calculated,
 * so it is only shown when the Sangam's backend supplies it from a licensed
 * provider or its own astrologer (see docs/CALENDAR_API.md):
 *   GET {VITE_CALENDAR_API_BASE_URL}/rasi-palan?date=YYYY-MM-DD
 *   → { date, predictions: { mesham: "…", rishabam: "…", … }, source }
 * Without a backend this rejects with CalendarNotConfiguredError; the Rasi
 * tab still shows the calculated Moon sign and Chandrashtamam.
 */

import { fetchCalendarJson, isDateKey } from './calendarService.js';
import { RASI_IDS } from '../data/rasiData.js';

function normalise(raw, dateKey) {
  if (!raw || typeof raw !== 'object' || typeof raw.predictions !== 'object' || raw.predictions === null) {
    throw new Error('Invalid rasi palan response');
  }
  if (raw.date && raw.date !== dateKey) throw new Error('Rasi palan response is for a different date');
  const predictions = {};
  RASI_IDS.forEach((id) => {
    const value = raw.predictions[id];
    predictions[id] = typeof value === 'string' && value.trim() ? value.trim() : null;
  });
  return {
    date: dateKey,
    predictions,
    source: {
      name: typeof raw.source?.name === 'string' ? raw.source.name : null,
      attribution: typeof raw.source?.attribution === 'string' ? raw.source.attribution : null,
    },
  };
}

export async function getDailyRasiPalan(dateKey, { signal } = {}) {
  if (!isDateKey(dateKey)) throw new Error('Invalid date');
  return normalise(await fetchCalendarJson('/rasi-palan', { date: dateKey }, { signal }), dateKey);
}
