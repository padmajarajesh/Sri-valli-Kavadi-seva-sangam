import { CalendarDays, MapPin, QrCode } from 'lucide-react';
import ImagePlaceholder from '../components/ImagePlaceholder.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import { THAIPOOSAM_2027 as EVENT } from '../data/eventData.js';
import './EventsPage.css';

/* Lucide v1 no longer ships brand icons, so the Instagram glyph is drawn here. */
function InstagramIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.3" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function DayHeading({ day }) {
  return (
    <>
      {day.day}
      <sup>{day.suffix}</sup> {day.month} <span className="event-schedule__weekday">({day.weekday})</span>
    </>
  );
}

function ProgramSchedule({ schedule }) {
  return (
    <div className="event-schedule" aria-labelledby="program-highlights-title">
      <h2 id="program-highlights-title" className="event-schedule__title">
        Program Highlights
      </h2>
      {schedule.map((day) => (
        <section key={day.id} className="event-schedule__day" aria-labelledby={`day-${day.id}`}>
          <h3 id={`day-${day.id}`} className="event-schedule__date">
            <DayHeading day={day} />
          </h3>
          <table className="event-schedule__table">
            <thead className="visually-hidden">
              <tr>
                <th scope="col">Program</th>
                <th scope="col">Time</th>
              </tr>
            </thead>
            <tbody>
              {day.programs.map((program) => (
                <tr key={`${program.name}-${program.time}`}>
                  <td className="event-schedule__program">{program.name}</td>
                  <td className="event-schedule__time">{program.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
    </div>
  );
}

export default function EventsPage() {
  const { artwork, details, guru, instagram, locationQr } = EVENT;

  return (
    <main className="events-page">
      {/* ---------- Festival: artwork, invitation and programme ---------- */}
      <section className="event-main section section--cream" aria-labelledby="event-title">
        <div className="container">
          <SectionHeading id="event-title" as="h1" title={EVENT.title} />

          <div className="event-main__grid">
            <Reveal as="figure" className="event-main__artwork">
              <img src={artwork.src} alt={artwork.alt} width={artwork.width} height={artwork.height} decoding="async" />
            </Reveal>

            <div className="event-main__content">
              <Reveal as="p" className="event-main__invitation">
                {EVENT.invitation}
              </Reveal>

              <Reveal>
                <ProgramSchedule schedule={EVENT.schedule} />
              </Reveal>

              <Reveal as="p" className="event-main__welcome">
                {EVENT.welcome}
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Guru, event details, Instagram and location ---------- */}
      <section className="event-info section section--sandal" aria-label="Event details">
        <div className="container event-info__grid">
          <Reveal as="figure" className="event-guru">
            <div className="event-guru__frame">
              {guru.photo?.src ? (
                <img src={guru.photo.src} alt={guru.photo.alt} width={guru.photo.width} height={guru.photo.height}
                  loading="lazy" decoding="async" />
              ) : (
                <ImagePlaceholder label={guru.name} ratio="4 / 5" />
              )}
            </div>
            <figcaption className="event-guru__name">{guru.name}</figcaption>
          </Reveal>

          <Reveal className="event-card event-details">
            <h2 className="event-card__title">Festival Details</h2>
            <dl className="event-details__list">
              <div className="event-details__item">
                <dt>
                  <CalendarDays size={20} strokeWidth={1.8} aria-hidden="true" /> Date
                </dt>
                <dd>
                  {details.dates}
                  <span>({details.days})</span>
                </dd>
              </div>
              <div className="event-details__item">
                <dt>
                  <MapPin size={20} strokeWidth={1.8} aria-hidden="true" /> Venue
                </dt>
                <dd>{details.venue}</dd>
              </div>
            </dl>
            <p className="event-details__blessing">
              Come with your family and loved ones to receive the grace of Lord Murugan. Vetrivel Muruganukku Arohara!
            </p>
          </Reveal>

          <Reveal className="event-card event-connect">
            <h2 className="event-card__title">Follow &amp; Find Us</h2>
            <a className="event-connect__instagram" href={instagram.url} target="_blank" rel="noopener noreferrer">
              <span className="event-connect__instagram-icon">
                <InstagramIcon />
              </span>
              <span>
                {instagram.handle}
                <span className="visually-hidden"> on Instagram (opens in a new tab)</span>
              </span>
            </a>
            <figure className="event-connect__qr">
              {locationQr?.src ? (
                <img src={locationQr.src} alt={locationQr.alt} width="170" height="170" loading="lazy" decoding="async" />
              ) : (
                <ImagePlaceholder label="Location QR code" icon={QrCode} ratio="1 / 1" />
              )}
              <figcaption>
                <MapPin size={16} strokeWidth={2} aria-hidden="true" /> {locationQr?.caption || 'Location'}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
