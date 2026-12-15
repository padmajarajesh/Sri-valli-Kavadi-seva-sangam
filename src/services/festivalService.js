/*
 * Upcoming Murugan festivals and observances.
 *
 *   1. The Sangam's backend, when VITE_CALENDAR_API_BASE_URL is set
 *      (see docs/CALENDAR_API.md):
 *        GET {base}/festivals?from=YYYY-MM-DD&days=120
 *        → { festivals: [{ id, type, date: "YYYY-MM-DD", name?, note? }], source }
 *   2. Otherwise, calculated in the browser from the tithi / nakshatra of each
 *      day (src/services/astro/tamilPanchangam.js), using the traditional day
 *      rules; these reproduce the published dates checked in the docs.
 * `type` matches an id in src/data/muruganObservances.js (unknown types are
 * shown under "other").
 */

import { CALENDAR_API_CONFIGURED, CALENDAR_LOCATION, FESTIVAL_LOOKAHEAD_DAYS } from './calendarConfig.js';
import { fetchCalendarJson, isDateKey } from './calendarService.js';

function normalise(raw) {
  if (!raw || !Array.isArray(raw.festivals)) throw new Error('Invalid festivals response');
  const festivals = raw.festivals
    .filter((item) => item && isDateKey(item.date) && typeof item.type === 'string')
    .map((item, index) => ({
      id: typeof item.id === 'string' ? item.id : `${item.type}-${item.date}-${index}`,
      type: item.type,
      date: item.date,
      name: typeof item.name === 'string' && item.name.trim() ? item.name.trim() : null,
      note: typeof item.note === 'string' && item.note.trim() ? item.note.trim() : null,
    }))
    .sort((a, b) => a.date.localeCompare(b.date));
  return {
    festivals,
    source: {
      name: typeof raw.source?.name === 'string' ? raw.source.name : null,
      attribution: typeof raw.source?.attribution === 'string' ? raw.source.attribution : null,
    },
  };
}

export async function getUpcomingFestivals(fromKey, { signal } = {}) {
  if (!isDateKey(fromKey)) throw new Error('Invalid date');
  if (CALENDAR_API_CONFIGURED) {
    return normalise(
      await fetchCalendarJson('/festivals', { from: fromKey, days: FESTIVAL_LOOKAHEAD_DAYS }, { signal }),
    );
  }
  const { calculateMuruganFestivals } = await import('./astro/tamilPanchangam.js');
  return normalise({
    festivals: calculateMuruganFestivals(fromKey, FESTIVAL_LOOKAHEAD_DAYS),
    source: { name: `வானியல் கணிப்பு · ${CALENDAR_LOCATION.name}`, attribution: 'லஹிரி அயனாம்சம்' },
  });
}
