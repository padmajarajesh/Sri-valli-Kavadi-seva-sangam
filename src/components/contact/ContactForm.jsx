import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Info, User, Phone, Mail, List, MessageSquareText } from 'lucide-react';
import { CONTACT_FORM_SUBJECTS } from '../../data/contactData.js';
import { CONTACT_DEMO_MODE, submitContactMessage } from '../../services/contactService.js';

const EMPTY = { name: '', mobile: '', email: '', subject: '', message: '' };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Indian mobile: 10 digits starting 6-9, optional +91 / 91 / 0 prefix; spaces and dashes allowed
const MOBILE_RE = /^(?:\+?91|0)?[6-9]\d{9}$/;

function validate(values) {
  const errors = {};
  const name = values.name.trim();
  const mobile = values.mobile.replace(/[\s-]/g, '');
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) errors.name = 'Please enter your full name.';
  else if (name.length < 2) errors.name = 'Name looks too short.';

  if (!mobile) errors.mobile = 'Please enter your mobile number.';
  else if (!MOBILE_RE.test(mobile)) errors.mobile = 'Enter a valid 10-digit mobile number, e.g. 98765 43210.';

  if (!email) errors.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(email)) errors.email = 'Enter a valid email address, e.g. name@example.com.';

  if (!values.subject) errors.subject = 'Please choose a subject.';

  if (!message) errors.message = 'Please write your message.';
  else if (message.length < 10) errors.message = 'Please write at least 10 characters.';

  return errors;
}

function Field({ id, label, icon: Icon, error, children }) {
  return (
    <div className={`contact-form__field${error ? ' has-error' : ''}`}>
      <label htmlFor={id} className="visually-hidden">
        {label} (required)
      </label>
      <div className="contact-form__control">
        <Icon className="contact-form__icon" size={18} strokeWidth={1.8} aria-hidden="true" />
        {children}
      </div>
      {error && (
        <p id={`${id}-error`} className="contact-form__error">
          <AlertCircle size={14} aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | demo | sent | failed

  const update = (event) => {
    const { name, value } = event.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) setErrors(validate(next));
    if (status !== 'idle' && status !== 'sending') setStatus('idle');
  };

  const blur = (event) => {
    setTouched((t) => ({ ...t, [event.target.name]: true }));
    setErrors(validate(values));
  };

  const submit = async (event) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, mobile: true, email: true, subject: true, message: true });
    if (Object.keys(found).length > 0) {
      setStatus('idle');
      event.currentTarget.querySelector(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }

    setStatus('sending');
    try {
      const payload = {
        name: values.name.trim(),
        mobile: values.mobile.replace(/[\s-]/g, ''),
        email: values.email.trim(),
        subject: values.subject,
        message: values.message.trim(),
      };
      const { delivered } = await submitContactMessage(payload);
      setStatus(delivered ? 'sent' : 'demo');
      if (delivered) {
        setValues(EMPTY);
        setTouched({});
      }
    } catch {
      setStatus('failed');
    }
  };

  const shown = (field) => (touched[field] ? errors[field] : undefined);
  const describe = (field) => (shown(field) ? `${field}-error` : undefined);

  return (
    <form className="contact-form" onSubmit={submit} noValidate aria-describedby={CONTACT_DEMO_MODE ? 'contact-demo-note' : undefined}>
      {CONTACT_DEMO_MODE && (
        <p id="contact-demo-note" className="contact-form__demo">
          <Info size={16} aria-hidden="true" />
          <span>
            <strong>Demo form:</strong> online messaging is not connected yet, so messages are not delivered.
            Please reach us on Instagram for now.
          </span>
        </p>
      )}

      <div className="contact-form__grid">
        <Field id="contact-name" label="Full Name" icon={User} error={shown('name')}>
          <input id="contact-name" name="name" type="text" autoComplete="name" required placeholder="Full Name *"
            value={values.name} onChange={update} onBlur={blur}
            aria-invalid={Boolean(shown('name'))} aria-describedby={describe('name')} />
        </Field>

        <Field id="contact-mobile" label="Mobile Number" icon={Phone} error={shown('mobile')}>
          <input id="contact-mobile" name="mobile" type="tel" inputMode="tel" autoComplete="tel" required
            placeholder="Mobile Number *"
            value={values.mobile} onChange={update} onBlur={blur}
            aria-invalid={Boolean(shown('mobile'))} aria-describedby={describe('mobile')} />
        </Field>

        <Field id="contact-email" label="Email Address" icon={Mail} error={shown('email')}>
          <input id="contact-email" name="email" type="email" autoComplete="email" required placeholder="Email Address *"
            value={values.email} onChange={update} onBlur={blur}
            aria-invalid={Boolean(shown('email'))} aria-describedby={describe('email')} />
        </Field>

        <Field id="contact-subject" label="Subject" icon={List} error={shown('subject')}>
          <select id="contact-subject" name="subject" required className={values.subject ? '' : 'is-empty'}
            value={values.subject} onChange={update} onBlur={blur}
            aria-invalid={Boolean(shown('subject'))} aria-describedby={describe('subject')}>
            <option value="" disabled>Subject *</option>
            {CONTACT_FORM_SUBJECTS.map((subject) => (
              <option key={subject} value={subject}>{subject}</option>
            ))}
          </select>
        </Field>

        <div className="contact-form__wide">
          <Field id="contact-message" label="Message" icon={MessageSquareText} error={shown('message')}>
            <textarea id="contact-message" name="message" rows={3} required placeholder="Message *"
              value={values.message} onChange={update} onBlur={blur}
              aria-invalid={Boolean(shown('message'))} aria-describedby={describe('message')} />
          </Field>
        </div>
      </div>

      <div className="contact-form__actions">
        <button type="submit" className="btn btn--primary contact-form__submit" disabled={status === 'sending'}>
          <Send size={18} aria-hidden="true" />
          {status === 'sending' ? 'Sending…' : 'Send Message'}
        </button>
      </div>

      <div className="contact-form__status" role="status" aria-live="polite">
        {status === 'sent' && (
          <p className="contact-form__notice contact-form__notice--success">
            <CheckCircle2 size={18} aria-hidden="true" />
            Thank you. Your message has been sent and the Sangam will reply soon. Vetrivel Muruganukku Arohara!
          </p>
        )}
        {status === 'demo' && (
          <p className="contact-form__notice contact-form__notice--demo">
            <Info size={18} aria-hidden="true" />
            Your details look complete, but this is a demo form: the message was <strong>not</strong> sent.
            Please contact the Sangam on Instagram instead.
          </p>
        )}
        {status === 'failed' && (
          <p className="contact-form__notice contact-form__notice--error">
            <AlertCircle size={18} aria-hidden="true" />
            Sorry, your message could not be sent. Please try again, or reach us on Instagram.
          </p>
        )}
      </div>
    </form>
  );
}
