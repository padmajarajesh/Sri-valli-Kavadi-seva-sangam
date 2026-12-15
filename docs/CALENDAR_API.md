# Tamil Calendar: Data Integration Guide

The floating Tamil calendar (`src/components/calendar/`) works **without any
backend**. The Panchangam and Murugan festival dates are calculated in the
browser from the real positions of the Sun and Moon, using
`src/services/astro/tamilPanchangam.js`. It is built on
[astronomy-engine](https://github.com/cosinekitty/astronomy), which is MIT
licensed and accurate to under an arcminute. The calculation code loads only
when the calendar is opened.

| Value | How it is calculated |
|---|---|
| Sunrise, sunset | Sun's upper limb at the horizon with refraction, for `CALENDAR_LOCATION` (default Chennai; edit `src/services/calendarConfig.js`) |
| Tithi, Nakshatra, Yogam, Karanam | Sidereal (Lahiri) Sun and Moon longitudes at sunrise, each with its end time and the one that follows |
| Tamil month and date | The Sun's sidereal sign. If the Sun enters a new sign before sunset, that day is day 1 |
| Tamil year | The 60-year cycle (2026–27 = பராபவ) |
| Rahu kalam, Yamagandam, Kuligai | Daytime divided into 8 parts, the part chosen by the weekday |
| Chandrashtamam | The rasi for which today's Moon sign is the 8th |
| Soolam, Parikaram | The traditional weekday table |
| Festivals | Traditional day rules (see the comment in `tamilPanchangam.js`) |

**Validation.** The calculated festival dates were checked against these
published dates, and all match:

- Thaipusam: 25 Jan 2024, 11 Feb 2025, 1 Feb 2026, 22 Jan 2027
- Panguni Uthiram: 25 Mar 2024, 11 Apr 2025
- Vaikasi Visakam: 23 May 2024, 9 Jun 2025
- Kandha Sashti (Soorasamharam): 7 Nov 2024, 27 Oct 2025
- Karthigai Deepam: 13 Dec 2024, 3 Dec 2025

Other checks: Chithirai 1 on 14 Apr 2025 began Visvavasu, Thai 1 fell on 14 Jan
2025, and Chennai sunrise times match. Printed panchangams can differ from each
other by a few minutes. When a nakshatra spans two days, temples sometimes
observe different days, so check major festival dates with the temple.

**What cannot be calculated:** the **Rasi Palan prediction text** is an
astrologer's interpretation. The Rasi tab shows the calculated Moon sign,
the Moon's house from each rasi and the Chandrashtamam. Prediction text appears
only when the backend below supplies it.

The backend is **optional** for the Panchangam and festivals. When
`VITE_CALENDAR_API_BASE_URL` is set, the website uses the backend for all three
sections instead of calculating them.

---

## 1. Architecture

```
Browser (React)                    Sangam backend (to be built)          Provider
──────────────                     ────────────────────────────          ────────
calendarService.js  ── GET ──▶  /panchangam?date=YYYY-MM-DD   ── API key ──▶  e.g. Prokerala
panchangamService.js            /rasi-palan?date=YYYY-MM-DD
rasiPalanService.js             /festivals?from=YYYY-MM-DD&days=120
festivalService.js
```

**Why a backend is required:** astrology providers authenticate with secret keys
or OAuth client secrets. Anything in the React code (including `VITE_*` variables)
is public, so the keys must live on a server. The backend also:

- caches each day's response, since the data for a date never changes; this keeps
  paid-API usage to a few calls per day, no matter how many visitors there are
- converts the provider's response into the shapes below, so the website never
  depends on one provider's format
- adds the provider's required attribution

Point the website at it with `VITE_CALENDAR_API_BASE_URL` (see `.env.example`).
Small serverless functions such as Cloudflare Workers, Netlify or Vercel
Functions, or Firebase Functions are enough.

---

## 2. Endpoints the website expects

All text values are in **Tamil**. Times are **24-hour `HH:mm` in IST**. Dates are
`YYYY-MM-DD`. Any field may be omitted or `null`; the website then shows "—" for it.

### `GET /panchangam?date=2027-01-25`

```json
{
  "date": "2027-01-25",
  "tamilYear": "… வருடம்",
  "tamilMonth": "தை",
  "tamilDate": 11,
  "tithi":     { "name": "…", "endTime": "18:42", "next": "…", "paksha": "வளர்பிறை" },
  "nakshatra": { "name": "…", "endTime": "09:15", "next": "…" },
  "yogam":     { "name": "…", "endTime": "21:03", "next": "…" },
  "karanam":   { "name": "…", "endTime": "07:10", "next": "…" },
  "sunrise": "06:41",
  "sunset":  "18:16",
  "rahuKalam":  { "start": "07:30", "end": "09:00" },
  "yamagandam": { "start": "10:30", "end": "12:00" },
  "kuligai":    { "start": "13:30", "end": "15:00" },
  "soolam": "…", "parikaram": "…",
  "moonRasi":       { "id": "magaram", "name": "மகரம்", "endTime": "20:10" },
  "chandrashtamam": { "id": "mithunam", "name": "மிதுனம்", "endTime": "20:10", "next": "…" },
  "source": { "name": "Provider name", "attribution": "Required credit text" }
}
```
(The values above only illustrate the format. They are not real Panchangam values.)

### `GET /rasi-palan?date=2027-01-25`

```json
{
  "date": "2027-01-25",
  "predictions": {
    "mesham": "…", "rishabam": "…", "mithunam": "…", "kadagam": "…",
    "simmam": "…", "kanni": "…", "thulam": "…", "viruchigam": "…",
    "dhanusu": "…", "magaram": "…", "kumbam": "…", "meenam": "…"
  },
  "source": { "name": "…", "attribution": "…" }
}
```
The keys are the `id`s in `src/data/rasiData.js`.

### `GET /festivals?from=2027-01-01&days=120`

```json
{
  "festivals": [
    { "id": "thaipoosam-2027", "type": "thaipoosam", "date": "2027-01-..", "note": "optional Tamil note" }
  ],
  "source": { "name": "…" }
}
```
`type` is one of: `sashti`, `kiruthigai`, `thaipoosam`, `panguni-uthiram`,
`vaikasi-visakam`, `kandha-sashti`, `aadi-kiruthigai`, `karthigai-deepam`, or any
other value, which is shown as "பிற முருகன் திருவிழாக்கள்". You can add an optional
`name` to override the displayed Tamil name. Descriptions come from
`src/data/muruganObservances.js`.

Monthly Sashti and Kiruthigai can be derived from the provider's daily tithi and
nakshatra. The annual festivals should be checked against a published Tamil
Panchangam or temple announcements, because the day chosen can vary between
traditions.

---

## 3. Providers researched (December 2026)

These are from public pages only. No account was created, and nothing has been
tested against a live API. Confirm the current docs, prices and terms before choosing.

| Provider | What it offers | Notes |
|---|---|---|
| **Prokerala Astrology API** (api.prokerala.com) | Daily Panchang, Tamil calendar, daily horoscope | Panchang localised in Tamil (`ta`). Free tier listed at 5,000 credits/month; paid plans from about $19/month. Credits cost double for non-English output. Uses OAuth client credentials, so a backend is required. **Recommended first choice** for its documentation and Tamil support. Check whether its daily horoscope text is available in Tamil. |
| **VedicAstroAPI** (vedicastroapi.com) | Panchang (tithi, nakshatra, yoga, karana, Rahu kalam / Gulika / Yamagandam, sunrise / sunset); lists Tamil among its languages | Beta pricing per its own page; third-party sites quote about ₹1,499/month. Confirm Tamil output per endpoint. |
| **Asterwise** (asterwise.com) | Lists a Tamil Panchanga endpoint and Rahu kaal / Gulika / Yamaganda | Not independently verified. |
| **Free Astrology API** / **Nitya Panchangam** | Free Panchang JSON | Check accuracy, Tamil names, attribution requirements and terms before relying on them. |

**Rasi Palan:** daily predictions are written content. Use a licensed provider's
text, or text written for the Sangam by its own astrologer, and keep the source
credit. Do not use auto-generated text presented as real predictions.

**Location:** Panchangam timings (sunrise, Rahu kalam and so on) depend on
location. Decide which city the calendar should follow (for example the Sangam's
home city or Palani) and configure it in the backend.

---

## 4. Going live checklist

1. Choose a provider and create an account (the Sangam's own account and terms).
2. Build and deploy the backend with the three endpoints above, keeping keys in
   the server's secret settings and caching per date.
3. Set `VITE_CALENDAR_API_BASE_URL` in the hosting environment and rebuild the site.
4. Check a few dates against a printed Tamil calendar.
5. Allow the website's domain in the backend's CORS settings.
