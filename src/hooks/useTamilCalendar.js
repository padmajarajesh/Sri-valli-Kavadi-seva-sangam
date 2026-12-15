import { useCallback, useEffect, useReducer, useState } from 'react';
import { CalendarNotConfiguredError, addDaysToKey, indiaTodayKey } from '../services/calendarService.js';
import { getDailyPanchangam } from '../services/panchangamService.js';
import { getDailyRasiPalan } from '../services/rasiPalanService.js';
import { getUpcomingFestivals } from '../services/festivalService.js';

/*
 * Results are cached for the page session, keyed by request, so switching tabs,
 * navigating between routes or reopening the calendar does not refetch.
 * Failed requests are not cached, so "retry" really retries.
 */
const cache = new Map();

/**
 * Loads one calendar resource.
 * status: 'loading' | 'ready' | 'unconfigured' | 'error'
 */
function useCalendarResource(cacheKey, load, enabled) {
  const [attempt, retry] = useReducer((n) => n + 1, 0);
  const [state, setState] = useState({ key: null, status: 'loading', data: null });

  useEffect(() => {
    if (!enabled) return undefined;
    if (cache.has(cacheKey)) {
      setState({ key: cacheKey, status: 'ready', data: cache.get(cacheKey) });
      return undefined;
    }
    const controller = new AbortController();
    setState({ key: cacheKey, status: 'loading', data: null });
    load({ signal: controller.signal })
      .then((data) => {
        cache.set(cacheKey, data);
        if (!controller.signal.aborted) setState({ key: cacheKey, status: 'ready', data });
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        const status = error instanceof CalendarNotConfiguredError ? 'unconfigured' : 'error';
        setState({ key: cacheKey, status, data: null });
      });
    return () => controller.abort();
    // `load` is derived from cacheKey, so cacheKey alone identifies the request
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cacheKey, enabled, attempt]);

  // Never show data from a previous date while the new one loads
  const current = state.key === cacheKey ? state : { status: 'loading', data: null };
  return { ...current, retry };
}

/**
 * Everything the calendar modal needs: today's India-local date, the date the
 * visitor is viewing (with previous / next / today), and the three data sets.
 */
export function useTamilCalendar(open) {
  const [todayKey, setTodayKey] = useState(indiaTodayKey);
  const [selectedKey, setSelectedKey] = useState(todayKey);

  // Each time the calendar opens, start again from today's date in India
  useEffect(() => {
    if (!open) return;
    const today = indiaTodayKey();
    setTodayKey(today);
    setSelectedKey(today);
  }, [open]);

  const goPrevious = useCallback(() => setSelectedKey((key) => addDaysToKey(key, -1)), []);
  const goNext = useCallback(() => setSelectedKey((key) => addDaysToKey(key, 1)), []);
  const goToday = useCallback(() => setSelectedKey(indiaTodayKey()), []);

  const panchangam = useCalendarResource(
    `panchangam:${selectedKey}`,
    (options) => getDailyPanchangam(selectedKey, options),
    open,
  );
  const rasiPalan = useCalendarResource(
    `rasi:${selectedKey}`,
    (options) => getDailyRasiPalan(selectedKey, options),
    open,
  );
  const festivals = useCalendarResource(
    `festivals:${todayKey}`,
    (options) => getUpcomingFestivals(todayKey, options),
    open,
  );

  return { todayKey, selectedKey, goPrevious, goNext, goToday, panchangam, rasiPalan, festivals };
}
