import { useEffect, useRef } from 'react';
import { TA, TA_MONTHS, tamilWeekdayFull } from '../../data/tamilCalendarText.js';
import { parseDateKey, weekdayOfKey } from '../../services/calendarService.js';

const REVEAL_SAFETY_MS = 3200; // in case animationend never fires (e.g. tab hidden)

/**
 * The day's cover sheet: a traditional tear-off calendar page that tugs at its
 * perforation, tears free and lifts away to reveal the day's calendar beneath.
 * Shown only on the first opening of each India-local day (see TamilCalendar.jsx).
 */
export default function CalendarReveal({ todayKey, onDone }) {
  const { month, day, year } = parseDateKey(todayKey);
  const doneRef = useRef(false);
  const skipRef = useRef(null);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    onDone();
  };

  useEffect(() => {
    skipRef.current?.focus({ preventScroll: true });
    const timer = setTimeout(finish, REVEAL_SAFETY_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="cal-reveal">
      <div
        className="cal-reveal__sheet"
        onAnimationEnd={(e) => e.animationName === 'cal-tear-away' && finish()}
      >
        <span className="cal-reveal__perforation" aria-hidden="true" />
        <span className="cal-reveal__om" aria-hidden="true">ௐ</span>
        <span className="cal-reveal__blessing">{TA.blessing}</span>
        <span className="cal-reveal__day">{day}</span>
        <span className="cal-reveal__month">
          {TA_MONTHS[month - 1]} {year}
        </span>
        <span className="cal-reveal__weekday">{tamilWeekdayFull(weekdayOfKey(todayKey))}</span>
        <button ref={skipRef} type="button" className="cal-reveal__skip" onClick={finish}>
          {TA.skipReveal}
        </button>
      </div>
    </div>
  );
}
