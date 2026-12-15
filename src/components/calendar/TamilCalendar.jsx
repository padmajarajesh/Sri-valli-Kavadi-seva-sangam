import { useCallback, useRef, useState } from 'react';
import FloatingCalendarButton from './FloatingCalendarButton.jsx';
import TamilCalendarModal from './TamilCalendarModal.jsx';
import { useTamilCalendar } from '../../hooks/useTamilCalendar.js';
import { indiaTodayKey, markDailyRevealPlayed, shouldPlayDailyReveal } from '../../services/calendarService.js';

const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

/**
 * Global Tamil calendar: the floating button plus the calendar modal.
 * Mounted once in RootLayout, so it is available on every page and keeps its
 * state (chosen tab, cached data) across route changes.
 */
export default function TamilCalendar() {
  const [open, setOpen] = useState(false);
  const [revealing, setRevealing] = useState(false);
  const [tab, setTab] = useState('panchangam');
  const buttonRef = useRef(null);
  const calendar = useTamilCalendar(open);

  // Decided in the click handler, once per opening: re-renders, route changes
  // and React StrictMode cannot replay it. The date is India-local (IST).
  const openCalendar = useCallback(() => {
    const today = indiaTodayKey();
    const firstOpeningToday = shouldPlayDailyReveal(today);
    if (firstOpeningToday) markDailyRevealPlayed(today); // a refresh mid-animation won't replay it
    setRevealing(firstOpeningToday && !prefersReducedMotion());
    setTab('panchangam');
    setOpen(true);
  }, []);

  const closeCalendar = useCallback(() => {
    setOpen(false);
    setRevealing(false);
    buttonRef.current?.focus(); // return focus to where the visitor was
  }, []);

  const endReveal = useCallback(() => setRevealing(false), []);

  return (
    <>
      <FloatingCalendarButton ref={buttonRef} onOpen={openCalendar} expanded={open} />
      {open && (
        <TamilCalendarModal
          calendar={calendar}
          tab={tab}
          onTabChange={setTab}
          revealing={revealing}
          onRevealDone={endReveal}
          onClose={closeCalendar}
        />
      )}
    </>
  );
}
