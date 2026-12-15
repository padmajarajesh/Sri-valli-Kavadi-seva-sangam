import { Link } from 'react-router-dom';
import { Images } from 'lucide-react';
import SectionHeading from '../SectionHeading.jsx';
import { GALLERY_PREVIEW } from '../../data/siteContent.js';
import './GalleryPreview.css';

export default function GalleryPreview() {
  return (
    <section className="section section--sandal gallery-preview" aria-labelledby="gallery-preview-title">
      <div className="container">
        <SectionHeading id="gallery-preview-title" kicker="Moments of devotion" title="Gallery" />
        <ul className="gallery-preview__grid">
          {GALLERY_PREVIEW.map((image) => (
            <li key={image.src} className="gallery-preview__item">
              <img
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading="lazy"
                decoding="async"
              />
            </li>
          ))}
        </ul>
        <div className="gallery-preview__action">
          <Link to="/gallery" className="btn btn--primary">
            <Images size={18} aria-hidden="true" /> View Full Gallery
          </Link>
        </div>
      </div>
    </section>
  );
}
