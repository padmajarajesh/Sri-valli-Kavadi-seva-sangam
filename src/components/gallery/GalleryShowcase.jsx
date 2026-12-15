import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, MapPin } from 'lucide-react';
import './GalleryShowcase.css';

const AUTO_ADVANCE_MS = 6000;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * Cinematic slideshow at the top of the gallery. Each photo is shown whole
 * (never cropped) over a blurred copy of itself, with a slow zoom, and the
 * temple's name in gold. It advances on its own, pausing while the visitor
 * hovers or uses its controls. `slides` items carry templeName and place.
 */
export default function GalleryShowcase({ slides, onOpen }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;
  const current = slides[Math.min(index, count - 1)];

  // A new selection starts again from its first photo
  useEffect(() => setIndex(0), [slides]);

  useEffect(() => {
    if (paused || count < 2 || prefersReducedMotion()) return undefined;
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [paused, count]);

  if (!current) return null;
  const go = (step) => setIndex((i) => (i + step + count) % count);

  return (
    <section
      className="showcase"
      aria-roledescription="carousel"
      aria-label="Featured temple photographs"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* blurred ambience from the current photo */}
      <div className="showcase__ambience" style={{ backgroundImage: `url(${current.thumb})` }} aria-hidden="true" />

      <div className="showcase__stage">
        {/* only the current photo and its neighbours are in the page, so they crossfade and preload */}
        {slides.map((slide, i) => {
          const distance = Math.min(Math.abs(i - index), count - Math.abs(i - index));
          if (distance > 1) return null;
          return (
            <img
              key={slide.src}
              className={`showcase__img${i === index ? ' is-active' : ''}`}
              src={slide.src}
              alt=""
              width={slide.width}
              height={slide.height}
              decoding="async"
              aria-hidden={i !== index}
            />
          );
        })}

        <button
          type="button"
          className="showcase__open"
          onClick={() => onOpen(current)}
          aria-label={`View larger: ${current.templeName}, ${current.caption}`}
        >
          <span className="showcase__open-hint" aria-hidden="true">
            <Expand size={18} />
          </span>
        </button>

        <div className="showcase__caption" key={current.src} aria-live="polite">
          <p className="showcase__name">{current.templeName}</p>
          <p className="showcase__meta">
            <MapPin size={15} aria-hidden="true" />
            {current.place}
            <span className="showcase__sep" aria-hidden="true">✦</span>
            <span className="showcase__text">{current.caption}</span>
          </p>
        </div>

        {count > 1 && (
          <>
            <button type="button" className="showcase__nav showcase__nav--prev" onClick={() => go(-1)} aria-label="Previous photo">
              <ChevronLeft size={26} aria-hidden="true" />
            </button>
            <button type="button" className="showcase__nav showcase__nav--next" onClick={() => go(1)} aria-label="Next photo">
              <ChevronRight size={26} aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {count > 1 && (
        <div className="showcase__dots" role="group" aria-label="Choose photo">
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              className={`showcase__dot${i === index ? ' is-active' : ''}${paused ? ' is-paused' : ''}`}
              onClick={() => setIndex(i)}
              aria-label={`Photo ${i + 1} of ${count}: ${slide.templeName}`}
              aria-current={i === index}
            >
              <span />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
