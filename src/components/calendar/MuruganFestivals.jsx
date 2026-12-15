import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import CalendarStatus, { SourceNote } from './CalendarStatus.jsx';
import { MURUGAN_OBSERVANCES, OTHER_OBSERVANCE, findObservance } from '../../data/muruganObservances.js';
import { TA, TA_MONTHS, TA_WEEKDAYS } from '../../data/tamilCalendarText.js';
import { daysBetweenKeys, parseDateKey, weekdayOfKey } from '../../services/calendarService.js';

// The rest appear with "more", keeping the panel within one screen (3 on very short screens)
const visibleUpcoming = () => (window.innerHeight < 760 ? 3 : 4);
const ALL_OBSERVANCES = [...MURUGAN_OBSERVANCES, OTHER_OBSERVANCE];

function relativeLabel(days) {
  if (days === 0) return TA.festivals.todayBadge;
  if (days === 1) return TA.festivals.tomorrow;
  return TA.festivals.inDays(days);
}

function FestivalItem({ festival, todayKey }) {
  const [open, setOpen] = useState(false);
  const info = findObservance(festival.type);
  const { year, month, day } = parseDateKey(festival.date);
  const weekday = TA_WEEKDAYS[weekdayOfKey(festival.date)];
  const days = daysBetweenKeys(todayKey, festival.date);
  const isToday = days === 0;
  const detailsId = `fest-${festival.id}`;

  return (
    <li className={`fest-item${isToday ? ' is-today' : ''}`}>
      <button
        type="button"
        className="fest-item__row"
        aria-expanded={open}
        aria-controls={detailsId}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="fest-item__date" aria-hidden="true">
          <span className="fest-item__day">{day}</span>
          <span className="fest-item__month">{TA_MONTHS[month - 1]}</span>
        </span>
        <span className="fest-item__main">
          <span className="fest-item__name">{festival.name || info.name}</span>
          <span className="fest-item__when">
            {isToday ? <span className="fest-item__badge">{TA.festivals.todayBadge}</span> : relativeLabel(days)}
            {' · '}
            {weekday}
          </span>
          <span className="visually-hidden">
            {TA_MONTHS[month - 1]} {day}, {year}
          </span>
        </span>
        <ChevronDown size={18} aria-hidden="true" className={`fest-item__chev${open ? ' is-flipped' : ''}`} />
      </button>
      <div id={detailsId} className="fest-item__details" hidden={!open}>
        <p>{info.description}</p>
        {festival.note && <p className="fest-item__note">{festival.note}</p>}
      </div>
    </li>
  );
}

export default function MuruganFestivals({ resource, todayKey }) {
  const [showAll, setShowAll] = useState(false);
  const [visibleCount] = useState(visibleUpcoming);
  const [observance, setObservance] = useState(ALL_OBSERVANCES[0].id);
  const data = resource.status === 'ready' ? resource.data : null;
  const upcoming = data ? data.festivals.filter((f) => f.date >= todayKey) : [];
  const shown = showAll ? upcoming : upcoming.slice(0, visibleCount);
  const hiddenCount = upcoming.length - visibleCount;
  const selected = ALL_OBSERVANCES.find((o) => o.id === observance);

  return (
    <section className="cal-section" aria-labelledby="cal-fest-title">
      <h3 id="cal-fest-title" className="cal-heading">
        {TA.festivals.upcoming}
      </h3>

      <CalendarStatus resource={resource} notConnectedText={TA.festivalsNotConnected} />
      {data &&
        (upcoming.length ? (
          <>
            <ul className="fest-list">
              {shown.map((festival) => (
                <FestivalItem key={festival.id} festival={festival} todayKey={todayKey} />
              ))}
            </ul>
            {hiddenCount > 0 && (
              <button type="button" className="cal-link" onClick={() => setShowAll((v) => !v)} aria-expanded={showAll}>
                {showAll ? TA.festivals.showLess : TA.festivals.showMore(hiddenCount)}
              </button>
            )}
          </>
        ) : (
          <p className="cal-status cal-status--notice">{TA.festivals.none}</p>
        ))}
      {data && <SourceNote source={data.source} />}

      {/* About each observance: tap a name to read its description */}
      <h4 className="cal-subhead">
        <span>{TA.festivals.about}</span>
      </h4>
      <div className="obs-chips" role="group" aria-label={TA.festivals.about}>
        {ALL_OBSERVANCES.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`obs-chip${observance === item.id ? ' is-active' : ''}`}
            aria-pressed={observance === item.id}
            aria-controls="obs-description"
            onClick={() => setObservance(item.id)}
          >
            {item.id === OTHER_OBSERVANCE.id ? 'பிற விசேஷ நாட்கள்' : item.name}
          </button>
        ))}
      </div>
      <div id="obs-description" className="obs-desc" aria-live="polite">
        <h5 className="obs-desc__name">{selected.name}</h5>
        <p className="obs-desc__text">{selected.description}</p>
      </div>
    </section>
  );
}
