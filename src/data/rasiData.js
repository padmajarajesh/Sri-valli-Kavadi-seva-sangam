/*
 * The twelve Rasis in traditional order, with their ruling planets (அதிபதி).
 * `id` is the stable key used by the backend and in localStorage.
 * Symbols are the standard zodiac glyphs; U+FE0E keeps them as text, not emoji.
 */

const glyph = (codePoint) => `${String.fromCodePoint(codePoint)}︎`;

export const RASIS = [
  { id: 'mesham', name: 'மேஷம்', symbol: glyph(0x2648), lord: 'செவ்வாய்' },
  { id: 'rishabam', name: 'ரிஷபம்', symbol: glyph(0x2649), lord: 'சுக்கிரன்' },
  { id: 'mithunam', name: 'மிதுனம்', symbol: glyph(0x264a), lord: 'புதன்' },
  { id: 'kadagam', name: 'கடகம்', symbol: glyph(0x264b), lord: 'சந்திரன்' },
  { id: 'simmam', name: 'சிம்மம்', symbol: glyph(0x264c), lord: 'சூரியன்' },
  { id: 'kanni', name: 'கன்னி', symbol: glyph(0x264d), lord: 'புதன்' },
  { id: 'thulam', name: 'துலாம்', symbol: glyph(0x264e), lord: 'சுக்கிரன்' },
  { id: 'viruchigam', name: 'விருச்சிகம்', symbol: glyph(0x264f), lord: 'செவ்வாய்' },
  { id: 'dhanusu', name: 'தனுசு', symbol: glyph(0x2650), lord: 'குரு' },
  { id: 'magaram', name: 'மகரம்', symbol: glyph(0x2651), lord: 'சனி' },
  { id: 'kumbam', name: 'கும்பம்', symbol: glyph(0x2652), lord: 'சனி' },
  { id: 'meenam', name: 'மீனம்', symbol: glyph(0x2653), lord: 'குரு' },
];

export const RASI_IDS = RASIS.map((rasi) => rasi.id);

export const findRasi = (id) => RASIS.find((rasi) => rasi.id === id) || null;
