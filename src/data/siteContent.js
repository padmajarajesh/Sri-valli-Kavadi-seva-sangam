/*
 * Website text and image data in one place.
 *
 * Anything marked PLACEHOLDER must be replaced with wording and facts
 * approved by Sri Valli Kavadi Seva Sangam. Do not publish invented history.
 */

import aboutImage from '../assets/images/gallery/img2.jpg';
import gallery1 from '../assets/images/gallery/img1.jpg';
import gallery3 from '../assets/images/gallery/img3.jpg';
import gallery4 from '../assets/images/gallery/img4.jpg';
import veeduThiruparankundram from '../assets/images/arupadai/thiruparankundram.jpg';
import veeduTiruchendur from '../assets/images/arupadai/tiruchendur.jpg';
import veeduPalani from '../assets/images/arupadai/palani.jpg';
import veeduSwamimalai from '../assets/images/arupadai/swamimalai.jpg';
import veeduPazhamudircholai from '../assets/images/arupadai/pazhamudircholai.jpg';
// Interim Thiruthani photo from Wikimedia Commons (credit required) until the Sangam supplies one
import veeduThiruthani from '../assets/images/temples/thiruthani/temple-exterior-sm.jpg';
import activityKavadi from '../assets/images/activities/kavadi.webp';
import activityAnnadhanam from '../assets/images/activities/annadhanam.webp';
import activityFestivals from '../assets/images/activities/festivals.webp';
import activityGuruVandanam from '../assets/images/activities/guru-vandanam.webp';
import activityPoojaAarti from '../assets/images/activities/pooja-aarti.webp';

export const SANGAM_NAME = 'Sri Valli Kavadi Seva Sangam';

// PLACEHOLDER: short introduction, to be confirmed by the Sangam.
export const SANGAM_SHORT_INTRO =
  'A gathering of Lord Murugan devotees, offering Kavadi seva, prayer and service with devotion.';

export const HERO = {
  kicker: SANGAM_NAME,
  title: 'Welcome to the Divine Grace of Lord Murugan',
  intro: SANGAM_SHORT_INTRO,
};

export const ABOUT_PREVIEW = {
  title: 'About the Sangam',
  // PLACEHOLDER: two short sentences, to be confirmed by the Sangam.
  text: 'United in devotion to Lord Murugan, our Sangam comes together for Kavadi seva, festivals and service to devotees.',
  image: { src: aboutImage, alt: 'Lord Murugan adorned with flower garlands and lamps', width: 720, height: 1280 },
};

/* The six sacred abodes of Lord Murugan (widely known traditions). */
export const ARUPADAI_VEEDU = [
  { name: 'Thiruparankundram', place: 'Madurai', note: 'Where Lord Murugan wed Deivanai.',
    image: { src: veeduThiruparankundram, alt: 'Thiruparankundram temple gopuram before the rock hill at dusk', position: 'center 35%' } },
  { name: 'Thiruchendur', place: 'Thoothukudi', note: 'The seashore abode of victory over Soorapadman.',
    image: { src: veeduTiruchendur, alt: 'Thiruchendur temple gopuram beside the sea', position: 'center 30%' } },
  { name: 'Palani', place: 'Dindigul', note: 'Hill temple of Dhandayuthapani, the renunciant.',
    image: { src: veeduPalani, alt: 'Hill temple on a cliff top among misty mountains', position: 'center 50%' } },
  { name: 'Swamimalai', place: 'Thanjavur', note: 'Where He taught the meaning of Om to Lord Shiva.',
    image: { src: veeduSwamimalai, alt: 'Colourful entrance gopuram of the Swamimalai temple', position: 'center 35%' } },
  { name: 'Thiruthani', place: 'Tiruvallur', note: 'The hill of peace, where He wed Sri Valli.',
    image: { src: veeduThiruthani, alt: 'The Rajagopuram of the Thiruthani hill temple', position: 'center 30%',
      credit: 'Photo: Shivashanky, CC BY-SA 4.0, via Wikimedia Commons' } },
  { name: 'Pazhamudircholai', place: 'Madurai', note: 'The forest abode near Azhagar Kovil.',
    image: { src: veeduPazhamudircholai, alt: 'Colourful gopuram of the Pazhamudircholai temple before forested green hills', position: 'center 30%' } },
];

export const ACTIVITIES = [
  { key: 'kavadi', title: 'Kavadi', note: 'Carried as an offering of devotion and gratitude.',
    image: { src: activityKavadi, alt: 'Devotees carrying ornate peacock-feather kavadis in a procession', position: '50% 40%' } },
  { key: 'annadhanam', title: 'Annadhanam', note: 'Sacred food offered freely to all devotees.',
    image: { src: activityAnnadhanam, alt: 'Volunteers serving rice and curries on banana leaves to seated devotees', position: '60% 50%' } },
  { key: 'festivals', title: 'Festivals', note: 'Thaipusam, Panguni Uttiram and Skanda Sashti.',
    image: { src: activityFestivals, alt: 'Priest offering aarti to the deity adorned with colourful flower garlands', position: '62% 50%' } },
  { key: 'guru-vandanam', title: 'Guru Vandanam', note: 'Seeking the blessings of the Guru with humility.',
    image: { src: activityGuruVandanam, alt: 'Devotee bowing at the feet of the Guru beside a lit brass lamp', position: '40% 50%' } },
  { key: 'pooja-aarti', title: 'Pooja & Aarti', note: 'Daily worship and aarti offered to Lord Murugan.',
    image: { src: activityPoojaAarti, alt: 'Priest offering aarti before a garlanded idol of Lord Murugan', position: '55% 50%' } },
];

export const GALLERY_PREVIEW = [
  { src: gallery1, alt: 'Silhouette of Lord Murugan with his peacock and Vel', width: 720, height: 1280 },
  { src: gallery3, alt: 'Golden Vel before a towering Murugan statue', width: 720, height: 900 },
  { src: gallery4, alt: 'Lord Murugan standing on a rock with his Vel and peacock', width: 720, height: 1279 },
];

export const CONTACT_PREVIEW = {
  title: 'Connect With the Sangam',
  text: 'For seva, festival participation or enquiries, we would be glad to hear from you.',
};

/* ---------- About Us page ---------- */

export const ABOUT_PAGE = {
  // PLACEHOLDER: the detailed introduction and history must come from the Sangam.
  intro: [
    SANGAM_SHORT_INTRO,
    'The full introduction to the Sangam, its founders and its seva will be added here once provided by the Sangam.',
  ],
  // PLACEHOLDER milestones for the Vel timeline. Replace year/title/text with confirmed facts.
  timeline: [
    { year: 'Year to be confirmed', title: 'The Sangam begins', text: 'Details to be provided by the Sangam.', placeholder: true },
    { year: 'Year to be confirmed', title: 'First Kavadi pilgrimage', text: 'Details to be provided by the Sangam.', placeholder: true },
    { year: 'Year to be confirmed', title: 'Annadhanam seva', text: 'Details to be provided by the Sangam.', placeholder: true },
    { year: 'Today', title: 'Serving devotees together', text: 'Details to be provided by the Sangam.', placeholder: true },
  ],
};

/* ---------- Kandha Sashti Kavasam audio ---------- */

export const KAVASAM_AUDIO = {
  title: 'Kandha Sashti Kavasam',
  subtitle: 'Devotional hymn',
  // Place a licensed recording at public/assets/audio/kandha-sashti-kavasam.mp3.
  // Until that file exists, the player shows an "audio not yet added" message.
  src: `${import.meta.env.BASE_URL}assets/audio/kandha-sashti-kavasam.mp3`,
};

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/our-team', label: 'Our Team' },
  { to: '/events', label: 'Events' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact Us' },
];
