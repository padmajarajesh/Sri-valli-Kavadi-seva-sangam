/*
 * Murugan festivals and observances: names and short devotional descriptions
 * (general, well-known traditions, no dates).
 *
 * Dates are NEVER hard-coded here: they come from the calendar backend
 * (festivalService.js), because they depend on the tithi / nakshatra of each year.
 * `id` is the `type` value the backend returns for each festival.
 */

export const MURUGAN_OBSERVANCES = [
  {
    id: 'sashti',
    name: 'சஷ்டி',
    description:
      'மாதந்தோறும் வளர்பிறையில் வரும் சஷ்டி திதி முருகப் பெருமானுக்கு உகந்த நாள். பக்தர்கள் விரதம் இருந்து கந்த சஷ்டி கவசம் பாடி வழிபடுவர்.',
  },
  {
    id: 'kiruthigai',
    name: 'கிருத்திகை',
    description:
      'மாதந்தோறும் வரும் கார்த்திகை நட்சத்திர நாள். கார்த்திகைப் பெண்களால் வளர்க்கப்பட்ட கார்த்திகேயனை விரதமிருந்து வழிபடும் புனித நாள்.',
  },
  {
    id: 'thaipoosam',
    name: 'தைப்பூசம்',
    description:
      'தை மாதப் பூச நட்சத்திரத் திருநாள். காவடி, பால்குடம் ஏந்தி, அரோகரா முழக்கத்துடன் முருகனைத் தரிசிக்கும் பெருவிழா; பழனியில் சிறப்பாகக் கொண்டாடப்படுகிறது.',
  },
  {
    id: 'panguni-uthiram',
    name: 'பங்குனி உத்திரம்',
    description:
      'பங்குனி மாத உத்திர நட்சத்திரத் திருநாள். தெய்வத் திருமணங்கள் நிகழ்ந்த மங்கல நாளாகப் போற்றப்பட்டு, முருகன் ஆலயங்களில் திருக்கல்யாண உற்சவம் நடைபெறும்.',
  },
  {
    id: 'vaikasi-visakam',
    name: 'வைகாசி விசாகம்',
    description:
      'வைகாசி மாத விசாக நட்சத்திரத் திருநாள். முருகப் பெருமான் அவதரித்த நாளாகக் கொண்டாடப்படும் புனித விழா.',
  },
  {
    id: 'kandha-sashti',
    name: 'கந்த சஷ்டி',
    description:
      'ஐப்பசி மாத வளர்பிறையில் ஆறு நாள் விரதமாக அனுசரிக்கப்படும் பெருவிழா. சஷ்டி அன்று சூரசம்ஹாரம் நடைபெற்று, தீமையை நன்மை வென்ற வெற்றி கொண்டாடப்படுகிறது.',
  },
  {
    id: 'aadi-kiruthigai',
    name: 'ஆடிக் கிருத்திகை',
    description:
      'ஆடி மாதக் கார்த்திகை நட்சத்திர நாள். அறுபடை வீடுகளிலும் பக்தர்கள் காவடி எடுத்துச் சிறப்பாக வழிபடும் விசேஷ நாள்.',
  },
  {
    id: 'karthigai-deepam',
    name: 'கார்த்திகை தீபம்',
    description:
      'கார்த்திகை மாதக் கார்த்திகை நட்சத்திர நாளில் இல்லங்களிலும் ஆலயங்களிலும் தீபம் ஏற்றி இறைவனை வழிபடும் ஒளித் திருநாள்.',
  },
];

/** Description for any other Murugan festival the backend may return. */
export const OTHER_OBSERVANCE = {
  id: 'other',
  name: 'பிற முருகன் திருவிழாக்கள் மற்றும் விசேஷ நாட்கள்',
  description:
    'ஆலயத் திருவிழாக்கள், செவ்வாய்க்கிழமை வழிபாடுகள் மற்றும் பிற விசேஷ நாட்களில் முருகப் பெருமானை வழிபட்டு அருள் பெறுவோம்.',
};

export const findObservance = (id) => MURUGAN_OBSERVANCES.find((o) => o.id === id) || OTHER_OBSERVANCE;
