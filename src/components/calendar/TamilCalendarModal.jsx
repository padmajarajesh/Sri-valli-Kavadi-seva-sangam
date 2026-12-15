import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import CalendarReveal from './CalendarReveal.jsx';
import DailyPanchangam from './DailyPanchangam.jsx';
import RasiPalan from './RasiPalan.jsx';
import MuruganFestivals from './MuruganFestivals.jsx';
import { TA } from '../../data/tamilCalendarText.js';
import '../../styles/calendar/modal.css';
import '../../styles/calendar/sections.css';

const TABS = ['panchangam', 'rasi', 'festivals'];

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Page scroll stays put behind the open calendar. */
function useScrollLock() {
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = previous;
    };
  }, []);
}

export default function TamilCalendarModal({ calendar, tab, onTabChange, revealing, onRevealDone, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const tabRefs = useRef({});
  useScrollLock();

  // Focus the close button on opening, and again once the reveal sheet has lifted
  // (while it plays, focus is on the sheet's own continue button)
  useEffect(() => {
    if (!revealing) closeRef.current?.focus();
  }, [revealing]);

  // Escape closes; Tab stays inside the dialog
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const items = [...dialogRef.current.querySelectorAll(FOCUSABLE)].filter(
        (el) => !el.closest('[hidden]') && el.getClientRects().length > 0,
      );
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  // Arrow keys move between tabs (WAI-ARIA tabs pattern)
  const onTabKeyDown = (event) => {
    const index = TABS.indexOf(tab);
    let next = null;
    if (event.key === 'ArrowRight') next = TABS[(index + 1) % TABS.length];
    if (event.key === 'ArrowLeft') next = TABS[(index - 1 + TABS.length) % TABS.length];
    if (event.key === 'Home') next = TABS[0];
    if (event.key === 'End') next = TABS[TABS.length - 1];
    if (!next) return;
    event.preventDefault();
    onTabChange(next);
    tabRefs.current[next]?.focus();
  };

  return createPortal(
    <div
      className="cal-backdrop"
      lang="ta"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className={`cal-paper${revealing ? ' is-revealing' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cal-title"
      >
        <header className="cal-header">
          <div className="cal-header__titles">
            <p className="cal-header__blessing">{TA.blessing}</p>
            <h2 id="cal-title" className="cal-header__title">
              {TA.appName}
            </h2>
          </div>
          <button ref={closeRef} type="button" className="cal-close" onClick={onClose} aria-label={TA.close}>
            <X size={22} aria-hidden="true" />
          </button>
        </header>

        <div className="cal-tabs" role="tablist" aria-label={TA.tabsLabel}>
          {TABS.map((id) => (
            <button
              key={id}
              ref={(el) => {
                tabRefs.current[id] = el;
              }}
              type="button"
              role="tab"
              id={`cal-tab-${id}`}
              aria-selected={tab === id}
              aria-controls={`cal-panel-${id}`}
              tabIndex={tab === id ? 0 : -1}
              className={`cal-tab${tab === id ? ' is-active' : ''}`}
              onClick={() => onTabChange(id)}
              onKeyDown={onTabKeyDown}
            >
              {TA.tabs[id]}
            </button>
          ))}
        </div>

        <div className="cal-body">
          <div role="tabpanel" id={`cal-panel-${tab}`} aria-labelledby={`cal-tab-${tab}`} className="cal-panel">
            {tab === 'panchangam' && <DailyPanchangam calendar={calendar} />}
            {tab === 'rasi' && <RasiPalan resource={calendar.rasiPalan} panchangam={calendar.panchangam} />}
            {tab === 'festivals' && <MuruganFestivals resource={calendar.festivals} todayKey={calendar.todayKey} />}
          </div>
        </div>

        {revealing && <CalendarReveal todayKey={calendar.todayKey} onDone={onRevealDone} />}
      </div>
    </div>,
    document.body,
  );
}
