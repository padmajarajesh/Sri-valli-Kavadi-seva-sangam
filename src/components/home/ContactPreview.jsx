import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import SectionHeading from '../SectionHeading.jsx';
import { CONTACT_PREVIEW } from '../../data/siteContent.js';
import './ContactPreview.css';

export default function ContactPreview() {
  return (
    <section className="section contact-preview" aria-labelledby="contact-preview-title">
      <div className="container contact-preview__inner">
        <SectionHeading id="contact-preview-title" kicker="Vetrivel Muruganukku Arohara" title={CONTACT_PREVIEW.title} light />
        <p className="contact-preview__text">{CONTACT_PREVIEW.text}</p>
        <Link to="/contact" className="btn btn--gold">
          <Phone size={18} aria-hidden="true" /> Contact Us
        </Link>
      </div>
    </section>
  );
}
