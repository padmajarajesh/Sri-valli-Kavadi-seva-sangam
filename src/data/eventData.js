/*
 * Events page content: Palani Thaipoosam Festival 2027.
 *
 * All text, dates, times and images are taken from the Sangam's
 * Thaipoosam 2027 poster. Update them here; the page needs no changes.
 *
 * Images in src/assets/images/events/thaipoosam-2027/ were cut from the
 * supplied poster (poster-reference.webp). For sharper results, replace them
 * with the original files, keeping the same file names:
 *   murugan-artwork.webp  the Murugan painting (artist credit is in the painting)
 *   guru-photo.webp       photograph of Guru C. Subramanya Swamy
 *   location-qr.png       the venue location QR code
 *   decor/*               poster decorations (no longer shown on the page)
 */

import muruganArtwork from '../assets/images/events/thaipoosam-2027/murugan-artwork.webp';
import guruPhoto from '../assets/images/events/thaipoosam-2027/guru-photo.webp';
import locationQr from '../assets/images/events/thaipoosam-2027/location-qr.png';

export const THAIPOOSAM_2027 = {
  title: 'Palani Thaipoosam Festival 2027',

  invitation:
    'With the divine grace of Arulmigu Lord Subramanya, we are pleased to invite all devotees, families, and well-wishers to participate in the sacred kavadi yatra and milk kudam offering during the auspicious THAIPOOSAM festival at Palani. This holy occasion represents the triumph of virtue and devotion. Carrying kavadi or offering paal kudam is believed to remove obstacles, grant prosperity, and bring spiritual upliftment.',

  welcome:
    'All devotees are warmly welcomed to join the yatra. May Lord Muruga shower His Vel blessings on you and your family with health, peace, and prosperity.',

  /* Program highlights: one entry per day, in order. */
  schedule: [
    {
      id: '2027-01-23',
      day: '23',
      suffix: 'rd',
      month: 'January 2027',
      weekday: 'Saturday',
      programs: [{ name: 'Murugan Azhaippu', time: '6:00 PM' }],
    },
    {
      id: '2027-01-24',
      day: '24',
      suffix: 'th',
      month: 'January 2027',
      weekday: 'Sunday',
      programs: [
        { name: 'Ganapathi Poojai', time: '8:30 AM' },
        { name: 'Kalasa Poojai', time: '9:00 AM' },
        { name: '21 Abhishekam to Lord Murugan', time: '9:30 AM' },
        { name: 'Thirupugazh Aradhanai by Guru C. Subramanya Swamy', time: '11:30 AM' },
        { name: 'Harati', time: '12:30 PM' },
        { name: 'Annadhanam', time: '1:30 PM' },
        { name: 'Bhajanai', time: '6:00 PM to 8:00 PM' },
      ],
    },
    {
      id: '2027-01-25',
      day: '25',
      suffix: 'th',
      month: 'January 2027',
      weekday: 'Monday',
      programs: [
        { name: 'Mel Poojai', time: '5:00 AM' },
        { name: 'Guru Patha Poojai', time: '6:00 AM' },
        { name: 'Kavadi Procession', time: '7:00 AM' },
        { name: 'Deepa Aradhanai', time: '12:30 PM' },
        { name: 'Annadhanam', time: '1:00 PM' },
      ],
    },
  ],

  details: {
    dates: '23rd, 24th and 25th January 2027',
    days: 'Saturday, Sunday and Monday',
    venue: 'Vairam Mahal, Palani',
  },

  guru: {
    name: 'Guru C. Subramanya Swamy',
    photo: { src: guruPhoto, alt: 'Guru C. Subramanya Swamy, adorned with flower garlands', width: 124, height: 160 },
  },

  instagram: {
    handle: '@srivallikavadi',
    url: 'https://www.instagram.com/srivallikavadi/',
  },

  // QR code as printed on the poster. Its destination is not stated on the
  // poster, so the page shows the image only and does not link anywhere.
  // Set src to null to show a "QR code to be supplied" placeholder instead.
  locationQr: { src: locationQr, alt: 'QR code for the venue location, from the festival poster', caption: 'Location' },

  artwork: {
    src: muruganArtwork,
    alt: 'Painting of Lord Murugan seated on his peacock with the Vel, flanked by Sri Valli and Deivanai',
    width: 418,
    height: 582,
  },
};
