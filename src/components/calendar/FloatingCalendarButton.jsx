import { forwardRef, useEffect, useState } from 'react';
import { TA, TA_MONTHS } from '../../data/tamilCalendarText.js';
import { indiaTodayKey, parseDateKey } from '../../services/calendarService.js';
import '../../styles/calendar/floatingButton.css';

/** Keeps the India-local date current, so the button turns over at midnight IST. */
function useIndiaToday() {
  const [todayKey, setTodayKey] = useState(indiaTodayKey);
  useEffect(() => {
    const id = setInterval(() => setTodayKey(indiaTodayKey()), 60 * 1000);
    return () => clearInterval(id);
  }, []);
  return todayKey;
}

/**
 * Small tear-off calendar sheet fixed at the bottom-right of every page,
 * showing today's date. Opens the Tamil calendar.
 */
const FloatingCalendarButton = forwardRef(function FloatingCalendarButton({ onOpen, expanded }, ref) {
  const { month, day } = parseDateKey(useIndiaToday());

  return (
    <button
      ref={ref}
      type="button"
      className="cal-fab"
      lang="ta"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-expanded={expanded}
      aria-label={`${TA.openCalendar}: ${TA_MONTHS[month - 1]} ${day}`}
    >
      <span className="cal-fab__sheet" aria-hidden="true">
        <span className="cal-fab__rings">
          <i />
          <i />
        </span>
        <span className="cal-fab__month">{TA_MONTHS[month - 1]}</span>
        <span className="cal-fab__day">{day}</span>
        <span className="cal-fab__vel">ஓம்</span>
      </span>
      <span className="cal-fab__tip" aria-hidden="true">
        {TA.appName}
      </span>
    </button>
  );
});

export default FloatingCalendarButton;
