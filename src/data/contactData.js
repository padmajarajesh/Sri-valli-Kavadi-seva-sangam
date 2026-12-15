/*
 * Contact Us page content.
 *
 * Only details supplied by the Sangam belong here. Any value left as null
 * shows a "to be updated" placeholder on the page, so nothing is invented.
 *
 *   phone     e.g. { display: '+91 98765 43210', tel: '+919876543210' }
 *   email     e.g. 'info@example.org'
 *   address   e.g. ['Street', 'Area', 'City 600001', 'Tamil Nadu']
 *   map       e.g. { embedUrl: 'https://www.google.com/maps/embed?pb=...', link: 'https://maps.app.goo.gl/...' }
 */

import { THAIPOOSAM_2027 } from './eventData.js';

export const CONTACT_INTRO = {
  kicker: 'Vetrivel Muruganukku Arohara',
  heading: 'Get in Touch',
  description:
    'We welcome devotees, families, and well-wishers to connect with Sri Valli Kavadi Seva Sangam. For enquiries, participation, or information about our devotional activities, please reach out to us.',
};

export const CONTACT_DETAILS = {
  // PLACEHOLDER: not yet supplied by the Sangam.
  phone: null,
  // PLACEHOLDER: not yet supplied by the Sangam.
  email: null,
  // PLACEHOLDER: the Sangam's own address has not been supplied.
  // (Vairam Mahal, Palani is only the Thaipoosam 2027 venue, so it is not used here.)
  address: null,
  // Verified: from the Sangam's Thaipoosam 2027 poster.
  instagram: THAIPOOSAM_2027.instagram,
};

// PLACEHOLDER: set once the Sangam's location is confirmed.
export const CONTACT_MAP = null;

export const CONTACT_FORM_SUBJECTS = [
  'General enquiry',
  'Kavadi seva participation',
  'Paal Kudam offering',
  'Annadhanam',
  'Festivals and events',
  'Other',
];
