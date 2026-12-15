import { useEffect, useState } from 'react';
import babyMurugan from '../assets/images/preloader/baby-murugan.jpg';
import peacockFeather from '../assets/images/preloader/peacock-feather.png';
import './Preloader.css';

// Peacock-fan feather angles (degrees from upright), left to right.
const FEATHER_ANGLES = [-72, -54, -36, -18, 0, 18, 36, 54, 72];

const MIN_VISIBLE_MS = 1200; // long enough for the opening animation, no artificial wait beyond it
const MAX_WAIT_MS = 6000; // never keep visitors waiting on a slow asset
const FADE_OUT_MS = 700;
const ROOT_CLASS = 'is-preloading'; // also added early by index.html to avoid a flash

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Resolves when the window has loaded and every eagerly loaded image on the page has settled.
 * Lazy images (loading="lazy", e.g. future gallery thumbnails) are skipped: they only load on scroll.
 */
function pageReady() {
  const windowLoaded =
    document.readyState === 'complete'
      ? Promise.resolve()
      : new Promise((resolve) => window.addEventListener('load', resolve, { once: true }));

  const eagerImages = Array.from(document.images).filter((img) => img.loading !== 'lazy');
  const images = eagerImages.map((img) =>
    img.complete
      ? Promise.resolve()
      : new Promise((resolve) => {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', resolve, { once: true });
        })
  );

  const fonts = document.fonts?.ready ?? Promise.resolve();
  return Promise.all([windowLoaded, fonts, ...images]);
}

/**
 * Full-screen devotional loading screen.
 * Calls onFinish once the page is ready and the fade-out has completed.
 */
export default function Preloader({ onFinish }) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const root = document.documentElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.classList.add(ROOT_CLASS);

    const ready = Promise.race([
      Promise.all([pageReady(), wait(reduceMotion ? 300 : MIN_VISIBLE_MS)]),
      wait(MAX_WAIT_MS),
    ]);

    ready.then(async () => {
      if (cancelled) return;
      setLeaving(true);
      root.classList.remove(ROOT_CLASS); // unlock scrolling; homepage entrance animations start
      await wait(reduceMotion ? 200 : FADE_OUT_MS);
      if (!cancelled) onFinish?.();
    });

    return () => {
      cancelled = true;
    };
  }, [onFinish]);

  return (
    <div
      className={`preloader${leaving ? ' is-leaving' : ''}`}
      role="status"
      aria-live="polite"
      aria-busy={!leaving}
    >
      <div className="preloader__stage">
        <div className="preloader__emblem" aria-hidden="true">
          <div className="preloader__fan">
            {FEATHER_ANGLES.map((angle, i) => (
              <img
                key={angle}
                className="preloader__feather"
                src={peacockFeather}
                alt=""
                width="149"
                height="440"
                draggable="false"
                style={{
                  '--angle': `${angle}deg`,
                  '--delay': `${0.25 + Math.abs(i - (FEATHER_ANGLES.length - 1) / 2) * 0.07}s`,
                }}
              />
            ))}
          </div>
          <div className="preloader__medallion">
            <img src={babyMurugan} alt="" width="400" height="400" draggable="false" />
          </div>
        </div>

        <p className="preloader__welcome">
          <span className="preloader__welcome-lead">Welcome to</span>
          <span className="preloader__welcome-name">Sri Valli Kavadi Seva Sangam</span>
        </p>

        <span className="preloader__bar" aria-hidden="true">
          <span />
        </span>
        <span className="visually-hidden">{leaving ? 'Loaded' : 'Loading'}</span>
      </div>
    </div>
  );
}
