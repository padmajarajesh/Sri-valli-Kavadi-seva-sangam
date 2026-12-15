import Reveal from '../Reveal.jsx';
import { LotusMark } from './Ornaments.jsx';

/**
 * One contact method. Shows `children` when the detail is known,
 * otherwise a clearly marked "to be updated" placeholder.
 */
export default function ContactCard({ icon: Icon, title, available, placeholder = 'To be updated soon', delay = 0, children }) {
  return (
    <Reveal as="li" className={`contact-card${available ? '' : ' contact-card--placeholder'}`} style={{ '--reveal-delay': `${delay}ms` }}>
      <span className="contact-card__icon" aria-hidden="true">
        <Icon size={26} strokeWidth={1.7} />
      </span>
      <div className="contact-card__text">
        <h3 className="contact-card__title">{title}</h3>
        <div className="contact-card__body">
          {available ? children : <p className="contact-card__placeholder">{placeholder}</p>}
        </div>
      </div>
      <LotusMark />
    </Reveal>
  );
}
