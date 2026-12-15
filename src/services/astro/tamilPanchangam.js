/*
 * Tamil Panchangam calculated in the browser from the positions of the Sun
 * and Moon (astronomy-engine, MIT licence, sub-arcminute accuracy).
 *
 * Conventions (those of Tamil Thirukanitha panchangams):
 *   - Sidereal zodiac with the Lahiri (Chitrapaksha) ayanamsa
 *   - Day runs sunrise to sunrise; values are those prevailing at sunrise,
 *     with the time each one ends
 *   - Tamil (solar) month: if the Sun enters the new sign before sunset, that
 *     day is day 1 of the month, otherwise the next day is
 *   - Rahu kalam / Yamagandam / Kuligai: daytime (sunrise→sunset) in 8 parts,
 *     the part chosen by the weekday
 *   - Times in IST for the configured location (calendarConfig.js)
 *
 * Panchangams from different publishers can differ by a few minutes (and, for
 * festivals, occasionally by a day) because of differing conventions.
 */

import { Body, EclipticGeoMoon, Observer, SearchMoonPhase, SearchRiseSet, SunPosition } from 'astronomy-engine';
import { CALENDAR_LOCATION } from '../calendarConfig.js';
import { addDaysToKey, parseDateKey, weekdayOfKey } from '../calendarService.js';

/* ---------- Tamil names ---------- */

export const TAMIL_MONTHS = [
  'சித்திரை', 'வைகாசி', 'ஆனி', 'ஆடி', 'ஆவணி', 'புரட்டாசி',
  'ஐப்பசி', 'கார்த்திகை', 'மார்கழி', 'தை', 'மாசி', 'பங்குனி',
];

const TITHIS = [
  'பிரதமை', 'துவிதியை', 'திருதியை', 'சதுர்த்தி', 'பஞ்சமி', 'சஷ்டி', 'சப்தமி', 'அஷ்டமி',
  'நவமி', 'தசமி', 'ஏகாதசி', 'துவாதசி', 'திரயோதசி', 'சதுர்த்தசி',
];

export const NAKSHATRAS = [
  'அசுவினி', 'பரணி', 'கார்த்திகை', 'ரோகிணி', 'மிருகசீரிடம்', 'திருவாதிரை', 'புனர்பூசம்',
  'பூசம்', 'ஆயில்யம்', 'மகம்', 'பூரம்', 'உத்திரம்', 'அஸ்தம்', 'சித்திரை', 'சுவாதி',
  'விசாகம்', 'அனுஷம்', 'கேட்டை', 'மூலம்', 'பூராடம்', 'உத்திராடம்', 'திருவோணம்',
  'அவிட்டம்', 'சதயம்', 'பூரட்டாதி', 'உத்திரட்டாதி', 'ரேவதி',
];

const YOGAS = [
  'விஷ்கம்பம்', 'பிரீதி', 'ஆயுஷ்மான்', 'சௌபாக்கியம்', 'சோபனம்', 'அதிகண்டம்', 'சுகர்மம்',
  'திருதி', 'சூலம்', 'கண்டம்', 'விருத்தி', 'துருவம்', 'வியாகாதம்', 'ஹர்ஷணம்', 'வஜ்ரம்',
  'சித்தி', 'வியதீபாதம்', 'வரீயான்', 'பரிகம்', 'சிவம்', 'சித்தம்', 'சாத்தியம்', 'சுபம்',
  'சுப்பிரம்', 'பிராம்மியம்', 'ஐந்திரம்', 'வைதிருதி',
];

const MOVABLE_KARANAS = ['பவம்', 'பாலவம்', 'கௌலவம்', 'தைதுலம்', 'கரசை', 'வணிசை', 'பத்திரை'];

const RASI_NAMES = [
  'மேஷம்', 'ரிஷபம்', 'மிதுனம்', 'கடகம்', 'சிம்மம்', 'கன்னி',
  'துலாம்', 'விருச்சிகம்', 'தனுசு', 'மகரம்', 'கும்பம்', 'மீனம்',
];
const RASI_IDS = [
  'mesham', 'rishabam', 'mithunam', 'kadagam', 'simmam', 'kanni',
  'thulam', 'viruchigam', 'dhanusu', 'magaram', 'kumbam', 'meenam',
];

/* 60-year cycle; index 0 (பிரபவ) began in April 1987 */
const TAMIL_YEARS = [
  'பிரபவ', 'விபவ', 'சுக்ல', 'பிரமோதூத', 'பிரசோற்பத்தி', 'ஆங்கீரச', 'ஸ்ரீமுக', 'பவ', 'யுவ', 'தாது',
  'ஈஸ்வர', 'வெகுதானிய', 'பிரமாதி', 'விக்கிரம', 'விஷு', 'சித்திரபானு', 'சுபானு', 'தாரண', 'பார்த்திப', 'விய',
  'சர்வஜித்', 'சர்வதாரி', 'விரோதி', 'விக்ருதி', 'கர', 'நந்தன', 'விஜய', 'ஜய', 'மன்மத', 'துர்முகி',
  'ஹேவிளம்பி', 'விளம்பி', 'விகாரி', 'சார்வரி', 'பிலவ', 'சுபகிருது', 'சோபகிருது', 'குரோதி', 'விசுவாவசு', 'பராபவ',
  'பிலவங்க', 'கீலக', 'சௌமிய', 'சாதாரண', 'விரோதகிருது', 'பரிதாபி', 'பிரமாதீச', 'ஆனந்த', 'ராட்சச', 'நள',
  'பிங்கள', 'காளயுக்தி', 'சித்தார்த்தி', 'ரௌத்திரி', 'துன்மதி', 'துந்துபி', 'ருத்ரோத்காரி', 'ரக்தாட்சி', 'குரோதன', 'அட்சய',
];

/* Traditional weekday tables (Sunday first) */
const RAHU_PART = [8, 2, 7, 5, 6, 4, 3];
const YAMA_PART = [5, 4, 3, 2, 1, 7, 6];
const KULIGAI_PART = [7, 6, 5, 4, 3, 2, 1];
const SOOLAM = ['மேற்கு', 'கிழக்கு', 'வடக்கு', 'வடக்கு', 'தெற்கு', 'மேற்கு', 'கிழக்கு'];
const PARIKARAM = ['வெல்லம்', 'தயிர்', 'பால்', 'பால்', 'தைலம்', 'வெல்லம்', 'தயிர்'];

/* ---------- Astronomy ---------- */

const HOUR = 3600 * 1000;
const IST_OFFSET = 5.5 * HOUR;
const NAK_SPAN = 360 / 27;

const norm = (deg) => ((deg % 360) + 360) % 360;
const wrap180 = (deg) => ((((deg + 180) % 360) + 360) % 360) - 180;

const observer = new Observer(CALENDAR_LOCATION.latitude, CALENDAR_LOCATION.longitude, 0);

/** Lahiri ayanamsa (degrees) for a JS Date: 23.8571° at J2000 plus general precession. */
function ayanamsa(date) {
  const T = (date.getTime() / 86400000 + 2440587.5 - 2451545.0) / 36525;
  return 23.85711 + (5028.796195 * T + 1.1054348 * T * T) / 3600;
}

const sunTropical = (date) => SunPosition(date).elon;
const moonTropical = (date) => EclipticGeoMoon(date).lon;
const sunSidereal = (date) => norm(sunTropical(date) - ayanamsa(date));
const moonSidereal = (date) => norm(moonTropical(date) - ayanamsa(date));
const elongation = (date) => norm(moonTropical(date) - sunTropical(date)); // 0–360, tithi angle
const yogaAngle = (date) => norm(sunSidereal(date) + moonSidereal(date));

/**
 * First moment after `start` when `angleFn` reaches `target` degrees
 * (all these angles only increase). Hourly steps, then bisection to ~1 s.
 */
function findCrossing(angleFn, target, start, maxHours = 40) {
  const diff = (date) => wrap180(angleFn(date) - target);
  let lo = start;
  let hi = null;
  for (let h = 1; h <= maxHours; h += 1) {
    const t = new Date(start.getTime() + h * HOUR);
    if (diff(t) >= 0) {
      hi = t;
      break;
    }
    lo = t;
  }
  if (!hi) return null;
  for (let i = 0; i < 22; i += 1) {
    const mid = new Date((lo.getTime() + hi.getTime()) / 2);
    if (diff(mid) >= 0) hi = mid;
    else lo = mid;
  }
  return hi;
}

/** Midnight at the start of a date in IST, as a JS Date */
function istMidnight(dateKey) {
  const { year, month, day } = parseDateKey(dateKey);
  return new Date(Date.UTC(year, month - 1, day) - IST_OFFSET);
}

/** "HH:mm" in IST */
function istTime(date) {
  const ist = new Date(date.getTime() + IST_OFFSET);
  return `${String(ist.getUTCHours()).padStart(2, '0')}:${String(ist.getUTCMinutes()).padStart(2, '0')}`;
}

/** IST calendar date of a moment, as YYYY-MM-DD */
function istDateKey(date) {
  const ist = new Date(date.getTime() + IST_OFFSET);
  const pad = (n) => String(n).padStart(2, '0');
  return `${ist.getUTCFullYear()}-${pad(ist.getUTCMonth() + 1)}-${pad(ist.getUTCDate())}`;
}

const sunTimesCache = new Map();
/** Sunrise and sunset (JS Dates) for a date at the configured location */
function sunTimes(dateKey) {
  if (!sunTimesCache.has(dateKey)) {
    const midnight = istMidnight(dateKey);
    const rise = SearchRiseSet(Body.Sun, observer, +1, midnight, 1);
    const set = SearchRiseSet(Body.Sun, observer, -1, midnight, 1);
    if (!rise || !set) throw new Error('Sunrise/sunset not found');
    sunTimesCache.set(dateKey, { sunrise: rise.date, sunset: set.date });
  }
  return sunTimesCache.get(dateKey);
}

/* ---------- Panchangam elements ---------- */

const tithiIndexAt = (date) => Math.floor(elongation(date) / 12); // 0–29
const nakshatraIndexAt = (date) => Math.floor(moonSidereal(date) / NAK_SPAN); // 0–26

function tithiName(index) {
  if (index === 14) return 'பௌர்ணமி';
  if (index === 29) return 'அமாவாசை';
  return TITHIS[index % 15];
}

function karanaName(index) {
  if (index === 0) return 'கிம்ஸ்துக்கினம்';
  if (index === 57) return 'சகுனி';
  if (index === 58) return 'சதுஷ்பாதம்';
  if (index === 59) return 'நாகவம்';
  return MOVABLE_KARANAS[(index - 1) % 7];
}

/**
 * The element prevailing at sunrise, when it ends, and what follows.
 * endTime is null when it lasts beyond the next sunrise (the whole day).
 */
function element({ angleFn, span, count, nameOf }, sunrise, nextSunrise) {
  const index = Math.floor(angleFn(sunrise) / span) % count;
  const end = findCrossing(angleFn, ((index + 1) * span) % 360, sunrise);
  const endsToday = end && end < nextSunrise;
  return {
    name: nameOf(index),
    endTime: endsToday ? istTime(end) : null,
    next: endsToday ? nameOf((index + 1) % count) : null,
  };
}

const TITHI = { angleFn: elongation, span: 12, count: 30, nameOf: tithiName };
const NAKSHATRA = { angleFn: moonSidereal, span: NAK_SPAN, count: 27, nameOf: (i) => NAKSHATRAS[i] };
const YOGA = { angleFn: yogaAngle, span: NAK_SPAN, count: 27, nameOf: (i) => YOGAS[i] };
const KARANA = { angleFn: elongation, span: 6, count: 60, nameOf: karanaName };
const MOON_SIGN = { angleFn: moonSidereal, span: 30, count: 12, nameOf: (i) => RASI_NAMES[i] };

/** Tamil solar month index (0 = சித்திரை) and day-of-month for a date */
function tamilSolarDate(dateKey) {
  const { sunset } = sunTimes(dateKey);
  const sign = Math.floor(sunSidereal(sunset) / 30);
  // When did the Sun enter this sign? (sankranti, at most ~32 days earlier)
  const sankranti = findCrossing(sunSidereal, sign * 30, new Date(sunset.getTime() - 33 * 24 * HOUR), 34 * 24);
  const sankrantiDay = istDateKey(sankranti);
  const firstDay = sankranti <= sunTimes(sankrantiDay).sunset ? sankrantiDay : addDaysToKey(sankrantiDay, 1);
  const { year, month, day } = parseDateKey(dateKey);
  const dayOfMonth = Math.round((Date.UTC(year, month - 1, day) - Date.UTC(...dateParts(firstDay))) / 86400000) + 1;
  return { monthIndex: sign, day: dayOfMonth };
}

function dateParts(key) {
  const { year, month, day } = parseDateKey(key);
  return [year, month - 1, day];
}

/** Tamil year name (the year begins on சித்திரை 1, mid-April) */
function tamilYearName(dateKey, monthIndex) {
  const { year, month } = parseDateKey(dateKey);
  const startYear = monthIndex <= 8 && month >= 4 ? year : year - 1;
  return TAMIL_YEARS[(((startYear - 1987) % 60) + 60) % 60];
}

/** The nth eighth of daytime, as { start, end } "HH:mm" */
function dayPart(sunrise, sunset, part) {
  const length = (sunset.getTime() - sunrise.getTime()) / 8;
  const start = new Date(sunrise.getTime() + (part - 1) * length);
  return { start: istTime(start), end: istTime(new Date(start.getTime() + length)) };
}

/**
 * Full daily Panchangam for a date (YYYY-MM-DD), in the shape the calendar
 * UI expects (see docs/CALENDAR_API.md).
 */
export function calculatePanchangam(dateKey) {
  const { sunrise, sunset } = sunTimes(dateKey);
  const { sunrise: nextSunrise } = sunTimes(addDaysToKey(dateKey, 1));
  const weekday = weekdayOfKey(dateKey);
  const tamil = tamilSolarDate(dateKey);

  const moonSign = element(MOON_SIGN, sunrise, nextSunrise);
  const moonSignIndex = Math.floor(moonSidereal(sunrise) / 30);
  const ashtamaIndex = (moonSignIndex + 5) % 12; // the rasi for which the Moon is in the 8th house

  return {
    date: dateKey,
    tamilMonth: TAMIL_MONTHS[tamil.monthIndex],
    tamilDate: String(tamil.day),
    tamilYear: `${tamilYearName(dateKey, tamil.monthIndex)} வருடம்`,
    tithi: { ...element(TITHI, sunrise, nextSunrise), paksha: tithiIndexAt(sunrise) < 15 ? 'வளர்பிறை' : 'தேய்பிறை' },
    nakshatra: element(NAKSHATRA, sunrise, nextSunrise),
    yogam: element(YOGA, sunrise, nextSunrise),
    karanam: element(KARANA, sunrise, nextSunrise),
    sunrise: istTime(sunrise),
    sunset: istTime(sunset),
    rahuKalam: dayPart(sunrise, sunset, RAHU_PART[weekday]),
    yamagandam: dayPart(sunrise, sunset, YAMA_PART[weekday]),
    kuligai: dayPart(sunrise, sunset, KULIGAI_PART[weekday]),
    soolam: SOOLAM[weekday],
    parikaram: PARIKARAM[weekday],
    moonRasi: { id: RASI_IDS[moonSignIndex], name: moonSign.name, endTime: moonSign.endTime },
    chandrashtamam: {
      id: RASI_IDS[ashtamaIndex],
      name: RASI_NAMES[ashtamaIndex],
      endTime: moonSign.endTime,
      next: moonSign.endTime ? RASI_NAMES[(ashtamaIndex + 1) % 12] : null,
    },
    source: {
      name: `வானியல் கணிப்பு · ${CALENDAR_LOCATION.name}`,
      attribution: 'லஹிரி அயனாம்சம்',
    },
  };
}

/* ---------- Murugan festivals ---------- */
/*
 * Day rules (checked against published dates 2024–2027, see docs/CALENDAR_API.md):
 *   - தைப்பூசம், பங்குனி உத்திரம், வைகாசி விசாகம் (full-moon festivals): among the
 *     days the nakshatra is in force, the day பௌர்ணமி is in force at sunrise;
 *     otherwise the day the nakshatra is in force at sunrise. If it falls twice
 *     in the Tamil month, the occurrence whose full moon lies inside the month.
 *   - கார்த்திகை தீபம் (lit at dusk): கார்த்திகை nakshatra in force in the
 *     pradosham, 1½ hours after sunset; same full-moon-in-month choice.
 *   - சஷ்டி / கந்த சஷ்டி (Soorasamharam, an evening observance): valarpirai
 *     sashti at sunset; கந்த சஷ்டி is the one in the lunar month that begins
 *     with the Sun in துலாம் (falls in ஐப்பசி).
 *   - கிருத்திகை / ஆடிக் கிருத்திகை: கார்த்திகை nakshatra at sunrise.
 */

const PURNIMA = 14;
const SASHTI = 5;
const KRITTIKA = 2;

/** Tithi / nakshatra at sunrise and at sunset of a day, and the Tamil month */
function dayFacts(dateKey) {
  const { sunrise, sunset } = sunTimes(dateKey);
  return {
    date: dateKey,
    sunrise,
    sunset,
    tithiRise: tithiIndexAt(sunrise),
    tithiSet: tithiIndexAt(sunset),
    nakRise: nakshatraIndexAt(sunrise),
    nakSet: nakshatraIndexAt(sunset),
    nakEvening: nakshatraIndexAt(new Date(sunset.getTime() + 1.5 * HOUR)),
    month: Math.floor(sunSidereal(sunset) / 30),
  };
}

/** `value` holds on this day, or is skipped between this day and the next (kshaya) */
const holds = (todayValue, tomorrowValue, index, count) =>
  todayValue === index || (todayValue === (index - 1 + count) % count && tomorrowValue === (index + 1) % count);

/** Whether the full moon nearest to `date` falls inside Tamil month `month` */
function fullMoonInMonth(date, month) {
  const before = SearchMoonPhase(180, new Date(date.getTime() - 16 * 24 * HOUR), 16);
  const after = SearchMoonPhase(180, date, 16);
  const nearest = [before, after]
    .filter(Boolean)
    .sort((a, b) => Math.abs(a.date - date) - Math.abs(b.date - date))[0];
  return { inMonth: nearest && Math.floor(sunSidereal(nearest.date) / 30) === month, distance: nearest ? Math.abs(nearest.date - date) : Infinity };
}

const ANNUAL = [
  { type: 'thaipoosam', nakshatra: 7, month: 9, rule: 'purnima' }, //        பூசம் in தை
  { type: 'panguni-uthiram', nakshatra: 11, month: 11, rule: 'purnima' }, //  உத்திரம் in பங்குனி
  { type: 'vaikasi-visakam', nakshatra: 15, month: 1, rule: 'purnima' }, //   விசாகம் in வைகாசி
  { type: 'karthigai-deepam', nakshatra: 2, month: 7, rule: 'evening' }, //   கார்த்திகை in கார்த்திகை
];

/** Pick the festival day from a run of consecutive days on which the nakshatra is in force */
function pickDay(run, festival) {
  if (festival.rule === 'evening') return run.find((d) => d.nakEvening === festival.nakshatra) || run[0];
  return (
    run.find((d) => d.tithiRise === PURNIMA) ||
    run.find((d) => d.nakRise === festival.nakshatra) ||
    run[0]
  );
}

/**
 * Murugan observances from `fromKey` for `days` days, as
 * [{ id, type, date }] sorted by date.
 */
export function calculateMuruganFestivals(fromKey, days) {
  // Look a month either side so every occurrence in a Tamil month is seen
  const startKey = addDaysToKey(fromKey, -32);
  const facts = [];
  for (let i = 0; i <= days + 64; i += 1) facts.push(dayFacts(addDaysToKey(startKey, i)));

  const found = [];

  // Monthly observances
  for (let i = 0; i < facts.length - 1; i += 1) {
    const today = facts[i];
    const tomorrow = facts[i + 1];
    if (holds(today.tithiSet, tomorrow.tithiSet, SASHTI, 30)) {
      const newMoon = SearchMoonPhase(0, new Date(today.sunset.getTime() - 20 * 24 * HOUR), 20);
      const kandha = newMoon && Math.floor(sunSidereal(newMoon.date) / 30) === 6;
      found.push({ type: kandha ? 'kandha-sashti' : 'sashti', date: today.date });
    }
    if (holds(today.nakRise, tomorrow.nakRise, KRITTIKA, 27)) {
      found.push({ type: today.month === 3 ? 'aadi-kiruthigai' : 'kiruthigai', date: today.date });
    }
  }

  // Annual festivals
  ANNUAL.forEach((festival) => {
    const occurrences = [];
    let run = [];
    facts.forEach((day) => {
      const present = [day.nakRise, day.nakSet, day.nakEvening].includes(festival.nakshatra);
      if (present) run.push(day);
      if ((!present || day === facts[facts.length - 1]) && run.length) {
        const chosen = pickDay(run, festival);
        if (chosen.month === festival.month) occurrences.push({ day: chosen, ...fullMoonInMonth(chosen.sunrise, festival.month) });
        run = [];
      }
    });
    // One per Tamil month and year: prefer the occurrence whose full moon is inside the month
    const best = new Map();
    occurrences.forEach((o) => {
      const key = `${o.day.month}-${o.day.date.slice(0, 4)}`;
      const score = (o.inMonth ? 0 : 1e12) + o.distance;
      if (!best.has(key) || score < best.get(key).score) best.set(key, { score, date: o.day.date });
    });
    best.forEach(({ date }) => found.push({ type: festival.type, date }));
  });

  // An annual festival replaces the monthly கிருத்திகை on the same day
  const annualDates = new Set(found.filter((f) => ANNUAL.some((a) => a.type === f.type)).map((f) => f.date));
  const endKey = addDaysToKey(fromKey, days);
  return found
    .filter((f) => !(f.type === 'kiruthigai' && annualDates.has(f.date)))
    .filter((f) => f.date >= fromKey && f.date <= endKey)
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((f, index) => ({ id: `${f.type}-${f.date}-${index}`, ...f }));
}
