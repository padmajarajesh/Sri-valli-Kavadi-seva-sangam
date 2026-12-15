import { Phone, Mail, MapPin, ExternalLink } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import ContactCard from '../components/contact/ContactCard.jsx';
import ContactForm from '../components/contact/ContactForm.jsx';
import { RibbonHeading } from '../components/contact/Ornaments.jsx';
import InstagramIcon from '../components/icons/InstagramIcon.jsx';
import { SANGAM_NAME } from '../data/siteContent.js';
import { CONTACT_INTRO, CONTACT_DETAILS, CONTACT_MAP } from '../data/contactData.js';
import lampsArt from '../assets/images/contact/lamps.webp';
import cornerLotusArt from '../assets/images/contact/corner-lotus.webp';
import './ContactPage.css';

function LocationMap() {
  if (CONTACT_MAP?.embedUrl) {
    return (
      <div className="contact-map__frame">
        <iframe
          title={`Map showing the location of ${SANGAM_NAME}`}
          src={CONTACT_MAP.embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    );
  }
  // Decorative stand-in: an abstract street pattern, not a real place.
  return (
    <div className="contact-map__placeholder">
      <span className="contact-map__pin" aria-hidden="true">
        <MapPin size={34} strokeWidth={1.6} fill="#6f2c8f" color="#f6dc8f" />
      </span>
      <p className="contact-map__pill">{CONTACT_INTRO.mapPlaceholder}</p>
    </div>
  );
}

export default function ContactPage() {
  const { phone, email, address, instagram } = CONTACT_DETAILS;

  return (
    <main className="contact-page" aria-labelledby="contact-title">
      {/* Decorations (from the supplied design): hanging lamps and lotus corners */}
      <div className="contact-page__decor" aria-hidden="true">
        <img src={lampsArt} alt="" className="contact-decor contact-decor--lamps-left" />
        <img src={lampsArt} alt="" className="contact-decor contact-decor--lamps-right" />
      </div>

      {/* Page title for screen readers and search engines (no visible intro text) */}
      <h1 id="contact-title" className="visually-hidden">Contact Us: {SANGAM_NAME}</h1>

      {/* ---------- Details + form ---------- */}
      <div className="contact-main container">
        <section className="contact-details" aria-labelledby="contact-details-title">
          <RibbonHeading id="contact-details-title">{CONTACT_INTRO.detailsHeading}</RibbonHeading>
          <ul className="contact-cards">
            <ContactCard icon={Phone} title="Phone" available={Boolean(phone)} delay={0}>
              {phone && <a href={`tel:${phone.tel}`}>{phone.display}</a>}
            </ContactCard>

            <ContactCard icon={Mail} title="Email" available={Boolean(email)} delay={80}>
              {email && <a href={`mailto:${email}`}>{email}</a>}
            </ContactCard>

            <ContactCard icon={MapPin} title="Address" available={Boolean(address)} delay={160}>
              {address && (
                <address>
                  {address.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
              )}
            </ContactCard>

            <ContactCard icon={InstagramIcon} title="Instagram" available={Boolean(instagram)} delay={240}>
              {instagram && (
                <a href={instagram.url} target="_blank" rel="noopener noreferrer">
                  {instagram.handle}
                  <ExternalLink size={15} aria-hidden="true" />
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              )}
            </ContactCard>
          </ul>
          <p className="contact-tagline">
            <span aria-hidden="true" className="contact-tagline__rule" />
            {CONTACT_INTRO.tagline}
            <span aria-hidden="true" className="contact-tagline__rule" />
          </p>
        </section>

        <Reveal as="section" className="contact-panel" aria-labelledby="contact-form-title">
          <RibbonHeading id="contact-form-title" className="contact-panel__ribbon">{CONTACT_INTRO.formHeading}</RibbonHeading>
          <p className="contact-panel__intro">{CONTACT_INTRO.formIntro}</p>
          <ContactForm />
        </Reveal>
      </div>

      {/* ---------- Location ---------- */}
      <section className="contact-map container" aria-labelledby="contact-map-title">
        <Reveal className="contact-map__box">
          <RibbonHeading id="contact-map-title" className="contact-map__ribbon">{CONTACT_INTRO.mapHeading}</RibbonHeading>
          <LocationMap />
        </Reveal>
        {CONTACT_MAP?.link && (
          <a className="btn btn--outline contact-map__link" href={CONTACT_MAP.link} target="_blank" rel="noopener noreferrer">
            <ExternalLink size={16} aria-hidden="true" /> Open in Google Maps
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        )}
      </section>

      {/* ---------- Blessing ---------- */}
      <footer className="contact-blessing">
        <img src={cornerLotusArt} alt="" aria-hidden="true" className="contact-decor contact-decor--corner-left" />
        <img src={cornerLotusArt} alt="" aria-hidden="true" className="contact-decor contact-decor--corner-right" />
        <p className="contact-blessing__text">
          <i aria-hidden="true" />
          {CONTACT_INTRO.blessing}
          <i aria-hidden="true" />
        </p>
      </footer>
    </main>
  );
}
