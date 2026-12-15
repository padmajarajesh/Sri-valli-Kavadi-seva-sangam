/*
 * Every label shown inside the Tamil calendar. The calendar is Tamil-only;
 * the rest of the website stays in English.
 */

export const TA_MONTHS = [
  'ஜனவரி', 'பிப்ரவரி', 'மார்ச்', 'ஏப்ரல்', 'மே', 'ஜூன்',
  'ஜூலை', 'ஆகஸ்ட்', 'செப்டம்பர்', 'அக்டோபர்', 'நவம்பர்', 'டிசம்பர்',
];

export const TA_WEEKDAYS = ['ஞாயிறு', 'திங்கள்', 'செவ்வாய்', 'புதன்', 'வியாழன்', 'வெள்ளி', 'சனி'];

export const TA = {
  appName: 'தமிழ் நாட்காட்டி',
  blessing: 'ஓம் சரவண பவ',
  openCalendar: 'தமிழ் நாட்காட்டியைத் திற',
  close: 'மூடு',
  skipReveal: 'தொடர',

  tabs: {
    panchangam: 'இன்றைய பஞ்சாங்கம்',
    rasi: 'ராசி பலன்',
    festivals: 'முருகன் விசேஷ நாட்கள்',
  },
  tabsLabel: 'நாட்காட்டிப் பகுதிகள்',

  previousDay: 'முந்தைய நாள்',
  nextDay: 'அடுத்த நாள்',
  today: 'இன்று',
  goToToday: 'இன்றைய தேதிக்குச் செல்',
  goToTodayShort: 'இன்றைக்குத் திரும்பு',
  dateNavigation: 'தேதி மாற்றம்',

  fields: {
    tamilMonth: 'தமிழ் மாதம்',
    tamilDate: 'தமிழ் தேதி',
    englishDate: 'ஆங்கில தேதி',
    weekday: 'கிழமை',
    tithi: 'திதி',
    nakshatra: 'நட்சத்திரம்',
    yogam: 'யோகம்',
    karanam: 'கரணம்',
    sunrise: 'சூரிய உதயம்',
    sunset: 'சூரிய அஸ்தமனம்',
    rahuKalam: 'ராகு காலம்',
    yamagandam: 'எமகண்டம்',
    kuligai: 'குளிகை',
    chandrashtamam: 'சந்திராஷ்டமம்',
    soolam: 'சூலம்',
    parikaram: 'பரிகாரம்',
  },
  until: 'வரை',
  then: 'பின்',

  loading: 'தகவல் ஏற்றப்படுகிறது…',
  error: 'தகவலைப் பெற இயலவில்லை. இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.',
  retry: 'மீண்டும் முயற்சி',
  notConnected:
    'பஞ்சாங்கத் தரவு மூலம் இன்னும் இணைக்கப்படவில்லை. சரிபார்க்கப்பட்ட தகவல் கிடைத்ததும் இங்கே காட்டப்படும்.',
  rasiNotConnected:
    'ராசி பலன் தரவு மூலம் இன்னும் இணைக்கப்படவில்லை. சரிபார்க்கப்பட்ட பலன்கள் கிடைத்ததும் இங்கே காட்டப்படும்.',
  festivalsNotConnected:
    'வரவிருக்கும் விசேஷ நாட்களின் தேதிகள் இன்னும் இணைக்கப்படவில்லை. சரிபார்க்கப்பட்ட நாட்காட்டித் தகவல் கிடைத்ததும் இங்கே காட்டப்படும்.',
  unavailable: 'தகவல் இல்லை',
  notAvailableValue: '—',

  sourceLabel: 'தகவல் மூலம்',

  rasi: {
    heading: 'தினசரி ராசி பலன்',
    intro: 'உங்கள் ராசியைத் தேர்ந்தெடுத்து இன்றைய பலனைப் பாருங்கள்.',
    gridLabel: 'பன்னிரண்டு ராசிகள்',
    favourite: 'விருப்ப ராசி',
    setFavourite: 'விருப்ப ராசியாக அமை',
    removeFavourite: 'விருப்பத்திலிருந்து நீக்கு',
    favouriteSaved: 'உங்கள் விருப்ப ராசியாகச் சேமிக்கப்பட்டது',
    lord: 'அதிபதி',
    todaysPalan: 'இன்றைய பலன்',
    chooseRasi: 'பலனைக் காண ஒரு ராசியைத் தேர்ந்தெடுக்கவும்.',
    noPrediction: 'இந்த ராசிக்கான இன்றைய பலன் கிடைக்கவில்லை.',
    moonToday: 'இன்று சந்திரன்',
    moonHouse: (n) => `உங்கள் ராசியிலிருந்து ${n}-ஆம் இடத்தில் சந்திரன்`,
    chandrashtamamWarning: 'இன்று உங்கள் ராசிக்குச் சந்திராஷ்டமம். முக்கிய முடிவுகளைத் தவிர்த்து, முருகப் பெருமானை வழிபடுங்கள்.',
    janmaWarning: 'இன்று சந்திரன் உங்கள் ராசியிலேயே உள்ளார் (ஜன்ம சந்திரன்).',
    predictionNeedsSource:
      'எழுத்து வடிவ ராசி பலன் ஒரு ஜோதிடரின் விளக்கம்; அதைக் கணக்கிட முடியாது. சங்கத்தின் ஜோதிடர் அல்லது உரிமம் பெற்ற தரவு மூலம் இணைக்கப்பட்டதும் இங்கே காட்டப்படும்.',
    calculated: 'கணிக்கப்பட்டது',
  },

  festivals: {
    upcoming: 'வரவிருக்கும் விசேஷ நாட்கள்',
    about: 'முருகப் பெருமானின் முக்கிய விசேஷ நாட்கள்',
    todayBadge: 'இன்று',
    tomorrow: 'நாளை',
    inDays: (n) => `இன்னும் ${n} நாட்களில்`,
    none: 'அடுத்த சில நாட்களில் விசேஷ நாட்கள் எதுவும் இல்லை.',
    showDetails: 'விவரம் காண்க',
    hideDetails: 'விவரத்தை மறை',
    showMore: (n) => `மேலும் ${n} நாட்கள்`,
    showLess: 'சுருக்கு',
    aboutHint: 'விவரம் அறிய ஒரு விசேஷ நாளைத் தொடவும்.',
  },
};

/** "டிசம்பர் 15, 2026" */
export function formatTamilEnglishDate({ year, month, day }) {
  return `${TA_MONTHS[month - 1]} ${day}, ${year}`;
}

/* Full day names, with the joined forms Tamil uses before கிழமை */
const TA_WEEKDAYS_FULL = [
  'ஞாயிற்றுக்கிழமை', 'திங்கட்கிழமை', 'செவ்வாய்க்கிழமை', 'புதன்கிழமை',
  'வியாழக்கிழமை', 'வெள்ளிக்கிழமை', 'சனிக்கிழமை',
];

/** 2 → "செவ்வாய்க்கிழமை" */
export function tamilWeekdayFull(index) {
  return TA_WEEKDAYS_FULL[index];
}

/**
 * "06:32" (24-hour) → "காலை 6.32" (as printed on Tamil calendars). Returns null for anything that is not a time,
 * so a malformed value from the data source is never shown as if it were real.
 */
export function formatTamilTime(value) {
  if (typeof value !== 'string') return null;
  const match = /^(\d{1,2}):(\d{2})/.exec(value.trim());
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = match[2];
  if (hours > 23 || Number(minutes) > 59) return null;
  let period;
  if (hours >= 4 && hours < 12) period = 'காலை';
  else if (hours >= 12 && hours < 16) period = 'மதியம்';
  else if (hours >= 16 && hours < 19) period = 'மாலை';
  else period = 'இரவு';
  const h12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${period} ${h12}.${minutes}`;
}

/** { start, end } → "காலை 7.30 – 9.00" (period not repeated when both share it), or null */
export function formatTamilTimeRange(range) {
  const start = formatTamilTime(range?.start);
  const end = formatTamilTime(range?.end);
  if (!start || !end) return null;
  const [startPeriod] = start.split(' ');
  const [endPeriod, endTime] = end.split(' ');
  return startPeriod === endPeriod ? `${start} – ${endTime}` : `${start} – ${end}`;
}
