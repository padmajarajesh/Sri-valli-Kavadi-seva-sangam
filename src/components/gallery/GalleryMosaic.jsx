import { Expand } from 'lucide-react';
import CategoryBadge from './CategoryBadge.jsx';
import './GalleryMosaic.css';

/**
 * Masonry wall of photos, each at its natural shape (nothing cropped).
 * Hovering or focusing a photo draws a gold frame and slides up its caption.
 * `items` carry templeName; `showTemple` adds the temple name to each caption.
 */
export default function GalleryMosaic({ items, onOpen, showTemple }) {
  return (
    <ul className={`mosaic${showTemple ? ' mosaic--named' : ''}`} role="list">
      {items.map((item, i) => (
        <li key={item.src} className="mosaic__item" style={{ '--i': Math.min(i, 14) }}>
          <button
            type="button"
            className="mosaic__tile"
            onClick={() => onOpen(item)}
            aria-label={`View larger: ${item.templeName}, ${item.caption}`}
          >
            <img
              src={item.thumb}
              alt=""
              width={item.width}
              height={item.height}
              loading="lazy"
              decoding="async"
            />
            <CategoryBadge category={item.category} compact />
            <span className="mosaic__zoom" aria-hidden="true">
              <Expand size={16} />
            </span>
            <span className="mosaic__caption" aria-hidden="true">
              {showTemple && <span className="mosaic__temple">{item.templeName}</span>}
              <span className="mosaic__text">{item.caption}</span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
