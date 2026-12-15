import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../SectionHeading.jsx';
import { ABOUT_PREVIEW } from '../../data/siteContent.js';
import './AboutPreview.css';

export default function AboutPreview() {
  const { image } = ABOUT_PREVIEW;
  return (
    <section className="section section--cream about-preview" aria-labelledby="about-preview-title">
      <div className="container about-preview__inner">
        <div className="about-preview__media">
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="about-preview__body">
          <SectionHeading id="about-preview-title" kicker="Who we are" title={ABOUT_PREVIEW.title} align="left" />
          <p className="about-preview__text">{ABOUT_PREVIEW.text}</p>
          <Link to="/about" className="btn btn--primary">
            Discover More <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
