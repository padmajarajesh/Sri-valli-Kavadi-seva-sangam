/*
 * Tamil calendar: data-source configuration (kept out of the UI components).
 *
 * The browser NEVER talks to a paid astrology provider directly and never
 * holds an API key. It calls the Sangam's own small backend (a proxy), which
 * keeps the provider credentials secret and returns the documented JSON
 * shapes. See docs/CALENDAR_API.md.
 *
 * Environment variables (set in a .env file, see .env.example):
 *   VITE_CALENDAR_API_BASE_URL  Base URL of the Sangam's calendar backend,
 *                               e.g. https://api.example.org/calendar
 *                               Leave empty until the backend exists.
 *
 * Without a backend, the Panchangam and festival dates are calculated in the
 * browser (src/services/astro/tamilPanchangam.js); Rasi Palan prediction
 * text needs the backend.
 */

const env = import.meta.env || {}; // also importable outside Vite (validation scripts)

export const CALENDAR_API_BASE_URL = (env.VITE_CALENDAR_API_BASE_URL || '').trim().replace(/\/+$/, '');

export const CALENDAR_API_CONFIGURED = CALENDAR_API_BASE_URL !== '';

/**
 * Place used for sunrise, sunset and the times derived from them
 * (Rahu kalam, Yamagandam, Kuligai). Chennai is the usual reference for
 * Tamil daily calendars; change it here to follow another town.
 */
export const CALENDAR_LOCATION = { name: 'சென்னை', latitude: 13.0827, longitude: 80.2707 };

/** Calendar dates are always decided in Indian Standard Time. */
export const CALENDAR_TIME_ZONE = 'Asia/Kolkata';

/** How far ahead to list upcoming festivals. */
export const FESTIVAL_LOOKAHEAD_DAYS = 120;

/** Network timeout for each request to the backend. */
export const REQUEST_TIMEOUT_MS = 12000;

/** localStorage keys */
export const STORAGE_KEYS = {
  revealDate: 'svkss.calendar.revealDate',
  favouriteRasi: 'svkss.calendar.favouriteRasi',
};
