import velImage from '../assets/images/vel-transparent.png';
import './VelTimeline.css';

/**
 * Devotional timeline drawn along a golden Vel: the Vel head crowns the top
 * and each milestone hangs from its shaft.
 * items: [{ year, title, text, placeholder? }]
 */
export default function VelTimeline({ items }) {
  return (
    <div className="vel-timeline">
      <div className="vel-timeline__head" aria-hidden="true">
        <img src={velImage} alt="" width="453" height="359" />
      </div>
      <ol className="vel-timeline__list">
        {items.map((item, i) => (
          <li
            key={`${item.title}-${i}`}
            className={`vel-timeline__item${item.placeholder ? ' is-placeholder' : ''}`}
          >
            <span className="vel-timeline__node" aria-hidden="true" />
            <div className="vel-timeline__card">
              <p className="vel-timeline__year">{item.year}</p>
              <h3 className="vel-timeline__title">{item.title}</h3>
              <p className="vel-timeline__text">{item.text}</p>
              {item.placeholder && <span className="vel-timeline__tag">Placeholder</span>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
