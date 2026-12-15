import { Link } from 'react-router-dom';
import { Landmark, MapPin } from 'lucide-react';
import SectionHeading from '../SectionHeading.jsx';
import ImagePlaceholder from '../ImagePlaceholder.jsx';
import { ARUPADAI_VEEDU } from '../../data/siteContent.js';
import './ArupadaiVeedu.css';

/* Each card shows the temple photo, or a marked placeholder if none is set. */
export default function ArupadaiVeedu() {
  return (
    <section id="arupadai-veedu" className="section section--sandal arupadai" aria-labelledby="arupadai-title">
      <div className="container">
        <SectionHeading id="arupadai-title" kicker="The six sacred abodes" title="Arupadai Veedu" />
        <ul className="arupadai__grid">
          {ARUPADAI_VEEDU.map((temple, i) => (
            <li key={temple.name}>
              <Link to="/arupadai-veedu" className="arupadai__card">
                <span className="arupadai__number" aria-hidden="true">
                  {i + 1}
                </span>
                {temple.image ? (
                  <span className="arupadai__media" style={{ '--arupadai-img': `url(${temple.image.src})` }}>
                    <img
                      src={temple.image.src}
                      alt={temple.image.alt}
                      loading="lazy"
                      decoding="async"
                    />
                    {temple.image.credit && <span className="arupadai__credit">{temple.image.credit}</span>}
                  </span>
                ) : (
                  <ImagePlaceholder label={temple.name} icon={Landmark} ratio="16 / 10" />
                )}
                <span className="arupadai__body">
                  <span className="arupadai__name">{temple.name}</span>
                  <span className="arupadai__place">
                    <MapPin size={14} aria-hidden="true" /> {temple.place}
                  </span>
                  <span className="arupadai__note">{temple.note}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
