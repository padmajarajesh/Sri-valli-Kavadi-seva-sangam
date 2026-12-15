import { Phone, Mail, MapPin, ExternalLink, MessageSquareHeart } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import ContactCard from '../components/contact/ContactCard.jsx';
import ContactForm from '../components/contact/ContactForm.jsx';
import InstagramIcon from '../components/icons/InstagramIcon.jsx';
import { SANGAM_NAME } from '../data/siteContent.js';
import { CONTACT_INTRO, CONTACT_DETAILS, CONTACT_MAP } from '../data/contactData.js';
import velIcon from '../assets/icons/vel-icon.png';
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
  return (
    <div className="contact-map__placeholder" role="img" aria-label="Map: location to be added">
      <span className="contact-map__pin" aria-hidden="true">
        <MapPin size={34} strokeWidth={1.5} />
      </span>
      <p className="contact-map__placeholder-title">Location to be added</p>
      <p className="contact-map__placeholder-note">The Sangam&rsquo;s map will appear here once the address is confirmed.</p>
    </div>
  );
}

export default function ContactPage() {
  const { phone, email, address, instagram } = CONTACT_DETAILS;

  return (
    <main className="contact-page">
      {/* Section 1: introduction + contact methods */}
      <section className="contact-intro section section--cream" aria-labelledby="contact-title">
        <img src={velIcon} alt="" className="contact-intro__vel" aria-hidden="true" />
        <div className="container">
          <Reveal>
            <SectionHeading id="contact-title" as="h1" kicker={CONTACT_INTRO.kicker} title={CONTACT_INTRO.heading} />
            <p className="contact-intro__text">{CONTACT_INTRO.description}</p>
          </Reveal>

          <h2 className="visually-hidden">Ways to reach us</h2>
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
                  <ExternalLink size={14} aria-hidden="true" />
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              )}
            </ContactCard>
          </ul>
        </div>
      </section>

      {/* Section 2: message form + location */}
      <section className="contact-connect section section--sandal" aria-labelledby="contact-form-title">
        <div className="container contact-connect__layout">
          <Reveal className="contact-panel contact-panel--form">
            <div className="contact-panel__head">
              <MessageSquareHeart size={22} strokeWidth={1.6} aria-hidden="true" />
              <h2 id="contact-form-title" className="contact-panel__title">Send Us a Message</h2>
            </div>
            <p className="contact-panel__note">Fields marked <span aria-hidden="true">*</span><span className="visually-hidden">with an asterisk</span> are required.</p>
            <ContactForm />
          </Reveal>

          <Reveal className="contact-panel contact-panel--map" aria-labelledby="contact-map-title">
            <div className="contact-panel__head">
              <MapPin size={22} strokeWidth={1.6} aria-hidden="true" />
              <h2 id="contact-map-title" className="contact-panel__title">Our Location</h2>
            </div>
            <LocationMap />
            {CONTACT_MAP?.link && (
              <a className="btn btn--outline contact-map__link" href={CONTACT_MAP.link} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={16} aria-hidden="true" /> Open in Google Maps
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            )}
          </Reveal>
        </div>
      </section>
    </main>
  );
}
