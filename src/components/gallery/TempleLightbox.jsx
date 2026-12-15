import { useCallback, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import CategoryBadge from './CategoryBadge.jsx';
import './TempleLightbox.css';

/**
 * Full-screen image viewer built on the native <dialog> (focus trap, Escape and
 * an inert page come from the browser). `items` is the list being browsed and
 * `index` the open photo, or null when closed.
 */
export default function TempleLightbox({ items, index, onClose, onIndexChange }) {
  const dialogRef = useRef(null);
  const swipeStart = useRef(null);
  const isOpen = index !== null && items.length > 0;
  const item = isOpen ? items[index] : null;

  const go = useCallback(
    (step) => onIndexChange((current) => (current + step + items.length) % items.length),
    [items.length, onIndexChange],
  );

  // Open / close the native dialog and lock page scrolling meanwhile
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
    if (!isOpen) return undefined;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = previous;
    };
  }, [isOpen]);

  // Preload the neighbouring photos so next / previous feel instant
  useEffect(() => {
    if (!isOpen || items.length < 2) return;
    [1, -1].forEach((step) => {
      const neighbour = items[(index + step + items.length) % items.length];
      const img = new Image();
      img.src = neighbour.src;
    });
  }, [isOpen, index, items]);

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      go(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      go(-1);
    }
  };

  const handlePointerDown = (event) => {
    swipeStart.current = { x: event.clientX, y: event.clientY };
  };

  const handlePointerUp = (event) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
  };

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label="Temple photo viewer"
      onClose={onClose}
      onKeyDown={handleKeyDown}
    >
      {item && (
        <div className="lightbox__layout">
          <div className="lightbox__bar">
            <p className="lightbox__counter" aria-live="polite">
              {index + 1} / {items.length}
            </p>
            <button type="button" className="lightbox__close" onClick={onClose} aria-label="Close viewer" autoFocus>
              <X size={22} aria-hidden="true" />
            </button>
          </div>

          <div
            className="lightbox__stage"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onClick={(event) => {
              if (event.target === event.currentTarget) onClose();
            }}
          >
            <img
              key={item.src}
              className="lightbox__img"
              src={item.src}
              alt={`${item.templeName}: ${item.caption}`}
              width={item.width}
              height={item.height}
              decoding="async"
              draggable="false"
            />
            {items.length > 1 && (
              <>
                <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={() => go(-1)} aria-label="Previous photo">
                  <ChevronLeft size={28} aria-hidden="true" />
                </button>
                <button type="button" className="lightbox__nav lightbox__nav--next" onClick={() => go(1)} aria-label="Next photo">
                  <ChevronRight size={28} aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          <div className="lightbox__caption" key={`caption-${item.src}`}>
            <div className="lightbox__title-row">
              <h2 className="lightbox__title">{item.templeName}</h2>
              <span className="lightbox__badge">
                <CategoryBadge category={item.category} />
              </span>
            </div>
            <p className="lightbox__text">{item.caption}</p>
            <p className="lightbox__credit">
              Photo: {item.credit} ·{' '}
              {item.licenseUrl ? (
                <a href={item.licenseUrl} target="_blank" rel="noopener noreferrer">
                  {item.license}
                </a>
              ) : (
                item.license
              )}{' '}
              ·{' '}
              <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">
                Wikimedia Commons
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            </p>
          </div>
        </div>
      )}
    </dialog>
  );
}
