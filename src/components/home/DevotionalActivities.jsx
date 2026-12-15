import SectionHeading from '../SectionHeading.jsx';
import { ACTIVITIES } from '../../data/siteContent.js';
import './DevotionalActivities.css';

export default function DevotionalActivities() {
  return (
    <section className="section section--cream activities" aria-labelledby="activities-title">
      <div className="container">
        <SectionHeading id="activities-title" kicker="Our seva" title="Devotional Activities" />
        <ul className="activities__grid">
          {ACTIVITIES.map((activity) => (
            <li key={activity.key} className="activities__card">
              <img
                className="activities__image"
                src={activity.image.src}
                alt={activity.image.alt}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: activity.image.position }}
              />
              <div className="activities__caption">
                <h3 className="activities__title">{activity.title}</h3>
                <p className="activities__note">{activity.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
