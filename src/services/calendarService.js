/*
 * Shared helpers for the Tamil calendar:
 *   - India-local (Asia/Kolkata) date keys in YYYY-MM-DD form
 *   - the backend request helper
 *   - small localStorage helpers (daily reveal, favourite Rasi)
 */

import {
  CALENDAR_API_BASE_URL,
  CALENDAR_API_CONFIGURED,
  CALENDAR_TIME_ZONE,
  REQUEST_TIMEOUT_MS,
  STORAGE_KEYS,
} from './calendarConfig.js';

/* ---------- Dates (India Standard Time) ---------- */

const indiaDateParts = new Intl.DateTimeFormat('en-GB', {
  timeZone: CALENDAR_TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

/** Today's date in India as YYYY-MM-DD. Evaluated on every call, so it follows midnight. */
export function indiaTodayKey(now = new Date()) {
  const parts = Object.fromEntries(indiaDateParts.formatToParts(now).map((p) => [p.type, p.value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}

const DATE_KEY = /^(\d{4})-(\d{2})-(\d{2})$/;

export function isDateKey(value) {
  return typeof value === 'string' && DATE_KEY.test(value);
}

/** Break a YYYY-MM-DD key into numbers. */
export function parseDateKey(key) {
  const [, y, m, d] = DATE_KEY.exec(key);
  return { year: Number(y), month: Number(m), day: Number(d) };
}

/** Day of the week (0 = Sunday) of a calendar date, independent of the visitor's time zone. */
export function weekdayOfKey(key) {
  const { year, month, day } = parseDateKey(key);
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay();
}

/** Move a date key by whole days. */
export function addDaysToKey(key, days) {
  const { year, month, day } = parseDateKey(key);
  const date = new Date(Date.UTC(year, month - 1, day + days));
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`;
}

/** Whole days from one key to another (b − a). */
export function daysBetweenKeys(a, b) {
  const toUtc = (key) => {
    const { year, month, day } = parseDateKey(key);
    return Date.UTC(year, month - 1, day);
  };
  return Math.round((toUtc(b) - toUtc(a)) / 86400000);
}

/* ---------- Backend requests ---------- */

/** Raised when no backend is configured: the UI shows the "not connected yet" state. */
export class CalendarNotConfiguredError extends Error {
  constructor() {
    super('Calendar data source is not configured');
    this.name = 'CalendarNotConfiguredError';
  }
}

/** GET a JSON document from the Sangam's calendar backend. */
export async function fetchCalendarJson(path, params, { signal } = {}) {
  if (!CALENDAR_API_CONFIGURED) throw new CalendarNotConfiguredError();

  const url = new URL(`${CALENDAR_API_BASE_URL}${path}`, window.location.origin);
  Object.entries(params || {}).forEach(([key, value]) => url.searchParams.set(key, String(value)));

  const timeout = new AbortController();
  const timer = setTimeout(() => timeout.abort(), REQUEST_TIMEOUT_MS);
  const onAbort = () => timeout.abort();
  signal?.addEventListener('abort', onAbort);

  try {
    const response = await fetch(url, { headers: { Accept: 'application/json' }, signal: timeout.signal });
    if (!response.ok) throw new Error(`Calendar request failed: ${response.status}`);
    return await response.json();
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', onAbort);
  }
}

/* ---------- localStorage (fails quietly when storage is blocked) ---------- */

function readStorage(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key, value) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
  } catch {
    /* private mode or storage disabled: the feature still works for this visit */
  }
}

/** True when the paper-reveal animation has not yet played on this India-local date. */
export function shouldPlayDailyReveal(todayKey) {
  return readStorage(STORAGE_KEYS.revealDate) !== todayKey;
}

export function markDailyRevealPlayed(todayKey) {
  writeStorage(STORAGE_KEYS.revealDate, todayKey);
}

export function readFavouriteRasi() {
  return readStorage(STORAGE_KEYS.favouriteRasi);
}

export function writeFavouriteRasi(rasiId) {
  writeStorage(STORAGE_KEYS.favouriteRasi, rasiId || null);
}
