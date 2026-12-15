import { Link } from 'react-router-dom';
import { HERO } from '../data/siteContent.js';
import heroSmall from '../assets/images/hero/hero-murugan-640.jpg';
import heroLarge from '../assets/images/hero/hero-murugan-1069.jpg';
import './Hero.css';

/*
 * Hero artwork supplied by the client.
 * To replace it: add the new files to src/assets/images/hero/, update the two
 * imports above, and set width/height to the new image's pixel size.
 */
const HERO_IMAGE = {
  srcSet: `${heroSmall} 640w, ${heroLarge} 1069w`,
  src: heroLarge,
  width: 1069,
  height: 1471,
  alt: 'Painting of Lord Murugan with his peacock, flanked by Sri Valli and Deivanai',
};

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__inner">
        <div className="hero__intro">
          <p className="hero__kicker">{HERO.kicker}</p>
          <h1 id="hero-title" className="hero__title">
            {HERO.title}
          </h1>
          <span className="hero__divider" aria-hidden="true">
            <span className="hero__divider-line" />
            <span className="hero__divider-gem" />
            <span className="hero__divider-line" />
          </span>
          <p className="hero__text">{HERO.intro}</p>
          <div className="hero__actions">
            <Link to="/about" className="btn btn--primary">
              About the Sangam
            </Link>
            <a href="#arupadai-veedu" className="btn btn--outline">
              Arupadai Veedu
            </a>
          </div>
        </div>

        <figure className="hero__figure">
          <div className="hero__frame">
            <span className="hero__corner hero__corner--tl" aria-hidden="true" />
            <span className="hero__corner hero__corner--tr" aria-hidden="true" />
            <span className="hero__corner hero__corner--bl" aria-hidden="true" />
            <span className="hero__corner hero__corner--br" aria-hidden="true" />
            <img
              className="hero__image"
              src={HERO_IMAGE.src}
              srcSet={HERO_IMAGE.srcSet}
              sizes="(min-width: 1024px) 440px, (min-width: 768px) 400px, calc(100vw - 90px)"
              width={HERO_IMAGE.width}
              height={HERO_IMAGE.height}
              alt={HERO_IMAGE.alt}
              decoding="async"
              fetchpriority="high"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
