import velIcon from '@/assets/icons/vel-icon.png';
import './TempleRail.css';

/**
 * A row of round, gold-ringed temple medallions: "All" first, then each
 * temple. A small gold mark separates the Arupadai Veedu from the other temples.
 */
export default function TempleRail({ temples, selected, onSelect, totalCount }) {
  let previousGroup = null;

  return (
    <nav className="temple-rail" aria-label="Choose a temple">
      <ul className="temple-rail__list" role="list">
        <li>
          <button
            type="button"
            className={`temple-rail__item temple-rail__item--all${selected === 'all' ? ' is-active' : ''}`}
            aria-pressed={selected === 'all'}
            onClick={() => onSelect('all')}
          >
            <span className="temple-rail__ring">
              <span className="temple-rail__all-face">
                <img src={velIcon} alt="" width="40" height="40" />
              </span>
            </span>
            <span className="temple-rail__name">All temples</span>
            <span className="temple-rail__count">{totalCount}</span>
          </button>
        </li>

        {temples.map((temple) => {
          const divider = previousGroup && previousGroup !== temple.group;
          previousGroup = temple.group;
          const cover = temple.images[0];
          return (
            <li key={temple.id} className={divider ? 'temple-rail__divided' : undefined}>
              <button
                type="button"
                className={`temple-rail__item${selected === temple.id ? ' is-active' : ''}`}
                aria-pressed={selected === temple.id}
                onClick={() => onSelect(temple.id)}
              >
                <span className="temple-rail__ring">
                  <img src={cover.thumb} alt="" width="96" height="96" loading="lazy" decoding="async" />
                </span>
                <span className="temple-rail__name">{temple.name}</span>
                <span className="temple-rail__count">{temple.images.length}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
