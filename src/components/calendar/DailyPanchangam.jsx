import { ChevronLeft, ChevronRight, Clock3, Sun } from 'lucide-react';
import CalendarStatus, { SourceNote } from './CalendarStatus.jsx';
import TempleSketch from './TempleSketch.jsx';
import {
  TA,
  TA_MONTHS,
  formatTamilEnglishDate,
  formatTamilTime,
  formatTamilTimeRange,
  tamilWeekdayFull,
} from '../../data/tamilCalendarText.js';
import { parseDateKey, weekdayOfKey } from '../../services/calendarService.js';
import velImage from '../../assets/images/vel-transparent.png';

const DASH = TA.notAvailableValue;

/** "label : value" row, as printed on a daily calendar sheet */
function Row({ label, children }) {
  return (
    <div className="cal-row">
      <dt className="cal-row__label">{label}</dt>
      <dd className={`cal-row__value${children ? '' : ' is-empty'}`}>{children || DASH}</dd>
    </div>
  );
}

/** "சஷ்டி இரவு 9.19 வரை, பின் சப்தமி", or just the name when it lasts all day */
function elementText(element) {
  if (!element?.name) return null;
  const until = formatTamilTime(element.endTime);
  if (!until) return element.name;
  return (
    <>
      {element.name} <span className="cal-row__time">{until} {TA.until}</span>
      {element.next && <span className="cal-row__then">, {TA.then} {element.next}</span>}
    </>
  );
}

export default function DailyPanchangam({ calendar }) {
  const { selectedKey, todayKey, goPrevious, goNext, goToday, panchangam } = calendar;
  const date = parseDateKey(selectedKey);
  const weekday = weekdayOfKey(selectedKey);
  const isToday = selectedKey === todayKey;
  const data = panchangam.status === 'ready' ? panchangam.data : null;
  const F = TA.fields;
  const tithi = data?.tithi ? { ...data.tithi, name: [data.tithi.paksha, data.tithi.name].filter(Boolean).join(' ') } : null;

  return (
    <section className="cal-section" aria-labelledby="cal-panchangam-title">
      <h3 id="cal-panchangam-title" className="visually-hidden">
        {TA.tabs.panchangam}: {formatTamilEnglishDate(date)}
      </h3>

      <article className="cal-page">
        <span className="cal-page__rings" aria-hidden="true" />
        <TempleSketch className="cal-page__sketch" />

        {/* ---- Top: English date | Tamil date ---- */}
        <div className="cal-page__top">
          <div className="cal-half cal-half--english">
            <p className="cal-ribbon">{TA_MONTHS[date.month - 1]}</p>
            <div className="cal-daynav">
              <button type="button" className="cal-daynav__arrow" onClick={goPrevious} aria-label={TA.previousDay} title={TA.previousDay}>
                <ChevronLeft size={22} aria-hidden="true" />
              </button>
              <p className="cal-bignum cal-bignum--english" aria-live="polite">
                {date.day}
              </p>
              <button type="button" className="cal-daynav__arrow" onClick={goNext} aria-label={TA.nextDay} title={TA.nextDay}>
                <ChevronRight size={22} aria-hidden="true" />
              </button>
            </div>
            <p className="cal-half__caption">
              {formatTamilEnglishDate(date)}
              <span className="cal-half__weekday">{tamilWeekdayFull(weekday)}</span>
            </p>
            {isToday ? (
              <span className="cal-today-tag">{TA.today}</span>
            ) : (
              <button type="button" className="cal-today-tag cal-today-tag--button" onClick={goToday} aria-label={TA.goToToday}>
                {TA.goToTodayShort}
              </button>
            )}
          </div>

          <div className="cal-half cal-half--tamil">
            <p className="cal-ribbon cal-ribbon--tamil">
              <span>{data?.tamilMonth || F.tamilMonth}</span>
              {data?.tamilYear && <span className="cal-ribbon__year">{data.tamilYear}</span>}
            </p>
            <p className="cal-bignum cal-bignum--tamil">
              {data?.tamilDate ? (
                <>
                  <span className="visually-hidden">{F.tamilDate}: </span>
                  {data.tamilDate}
                </>
              ) : (
                DASH
              )}
            </p>
            <img className="cal-half__vel" src={velImage} alt="" aria-hidden="true" width="453" height="359" />
          </div>
        </div>

        <CalendarStatus resource={panchangam} />

        {/* ---- Boxes ---- */}
        <div className="cal-boxes">
          <dl className="cal-box cal-box--sun">
            <Sun className="cal-box__icon" size={26} aria-hidden="true" />
            <Row label={F.sunrise}>{formatTamilTime(data?.sunrise)}</Row>
            <Row label={F.sunset}>{formatTamilTime(data?.sunset)}</Row>
          </dl>

          <dl className="cal-box cal-box--times">
            <Clock3 className="cal-box__icon" size={24} aria-hidden="true" />
            <Row label={F.rahuKalam}>{formatTamilTimeRange(data?.rahuKalam)}</Row>
            <Row label={F.yamagandam}>{formatTamilTimeRange(data?.yamagandam)}</Row>
            <Row label={F.kuligai}>{formatTamilTimeRange(data?.kuligai)}</Row>
          </dl>

          <dl className="cal-box cal-box--angam">
            <Row label={F.tithi}>{elementText(tithi)}</Row>
            <Row label={F.nakshatra}>{elementText(data?.nakshatra)}</Row>
            <Row label={F.karanam}>{elementText(data?.karanam)}</Row>
          </dl>

          <dl className="cal-box cal-box--more">
            <Row label={F.yogam}>{elementText(data?.yogam)}</Row>
            <Row label={F.chandrashtamam}>{elementText(data?.chandrashtamam)}</Row>
            <Row label={F.soolam}>{data?.soolam}</Row>
            <Row label={F.parikaram}>{data?.parikaram}</Row>
          </dl>
        </div>
      </article>

      {data && <SourceNote source={data.source} />}
    </section>
  );
}
