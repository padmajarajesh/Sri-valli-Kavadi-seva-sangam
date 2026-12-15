import { useState } from 'react';
import { Star } from 'lucide-react';
import CalendarStatus, { SourceNote } from './CalendarStatus.jsx';
import { RASIS, RASI_IDS, findRasi } from '../../data/rasiData.js';
import { TA, formatTamilTime } from '../../data/tamilCalendarText.js';
import { readFavouriteRasi, writeFavouriteRasi } from '../../services/calendarService.js';

/** House (1–12) of the Moon counted from the visitor's rasi */
function moonHouseFrom(rasiId, moonId) {
  const from = RASI_IDS.indexOf(rasiId);
  const moon = RASI_IDS.indexOf(moonId);
  if (from < 0 || moon < 0) return null;
  return ((moon - from + 12) % 12) + 1;
}

export default function RasiPalan({ resource, panchangam }) {
  const [favourite, setFavourite] = useState(() => findRasi(readFavouriteRasi())?.id || null);
  // Open on the visitor's favourite Rasi, if they have one
  const [selected, setSelected] = useState(favourite);
  const [justSaved, setJustSaved] = useState(false);

  const rasi = findRasi(selected);
  const data = resource.status === 'ready' ? resource.data : null;
  const prediction = rasi && data ? data.predictions[rasi.id] : null;
  const isFavourite = rasi && favourite === rasi.id;
  const sky = panchangam?.status === 'ready' ? panchangam.data : null;
  const house = rasi && sky?.moonRasi ? moonHouseFrom(rasi.id, sky.moonRasi.id) : null;
  const moonUntil = formatTamilTime(sky?.moonRasi?.endTime);

  const toggleFavourite = () => {
    const next = isFavourite ? null : rasi.id;
    setFavourite(next);
    writeFavouriteRasi(next);
    setJustSaved(Boolean(next));
  };

  const choose = (id) => {
    setSelected(id);
    setJustSaved(false);
  };

  return (
    <section className="cal-section" aria-labelledby="cal-rasi-title">
      <h3 id="cal-rasi-title" className="cal-heading">
        {TA.rasi.heading}
      </h3>
      <p className="cal-intro">{TA.rasi.intro}</p>
      {sky?.moonRasi && (
        <p className="rasi-moon">
          {TA.rasi.moonToday} : <strong>{sky.moonRasi.name}</strong>
          {moonUntil && ` (${moonUntil} ${TA.until})`}
          {sky.chandrashtamam && (
            <>
              {' · '}
              {TA.fields.chandrashtamam} : <strong>{sky.chandrashtamam.name}</strong>
            </>
          )}
        </p>
      )}

      <ul className="rasi-grid" aria-label={TA.rasi.gridLabel}>
        {RASIS.map((item, index) => {
          const fav = favourite === item.id;
          return (
            <li key={item.id}>
              <button
                type="button"
                className={`rasi-tile${selected === item.id ? ' is-selected' : ''}${fav ? ' is-favourite' : ''}`}
                aria-pressed={selected === item.id}
                aria-controls="rasi-detail"
                onClick={() => choose(item.id)}
              >
                <span className="rasi-tile__num" aria-hidden="true">{index + 1}</span>
                <span className="rasi-tile__symbol" aria-hidden="true">{item.symbol}</span>
                <span className="rasi-tile__name">{item.name}</span>
                {fav && (
                  <span className="rasi-tile__star">
                    <Star size={14} fill="currentColor" aria-hidden="true" />
                    <span className="visually-hidden">{TA.rasi.favourite}</span>
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>

      <div id="rasi-detail" className="rasi-detail" aria-live="polite">
        {!rasi ? (
          <p className="rasi-detail__hint">{TA.rasi.chooseRasi}</p>
        ) : (
          <>
            <div className="rasi-detail__head">
              <span className="rasi-detail__symbol" aria-hidden="true">{rasi.symbol}</span>
              <div className="rasi-detail__titles">
                <h4 className="rasi-detail__name">
                  {rasi.name}
                  {isFavourite && <span className="rasi-detail__badge">{TA.rasi.favourite}</span>}
                </h4>
                <p className="rasi-detail__lord">
                  {TA.rasi.lord}: {rasi.lord}
                </p>
              </div>
              <button
                type="button"
                className={`cal-btn cal-btn--fav${isFavourite ? ' is-on' : ''}`}
                aria-pressed={Boolean(isFavourite)}
                onClick={toggleFavourite}
              >
                <Star size={16} fill={isFavourite ? 'currentColor' : 'none'} aria-hidden="true" />
                {isFavourite ? TA.rasi.removeFavourite : TA.rasi.setFavourite}
              </button>
            </div>
            {justSaved && isFavourite && (
              <p className="rasi-detail__saved" role="status">
                {TA.rasi.favouriteSaved}
              </p>
            )}

            {house && (
              <ul className="rasi-detail__sky">
                <li>{TA.rasi.moonHouse(house)}</li>
                {house === 8 && <li className="is-warning">{TA.rasi.chandrashtamamWarning}</li>}
                {house === 1 && <li>{TA.rasi.janmaWarning}</li>}
              </ul>
            )}

            <h5 className="rasi-detail__label">{TA.rasi.todaysPalan}</h5>
            <CalendarStatus resource={resource} notConnectedText={TA.rasi.predictionNeedsSource} />
            {data && <p className="rasi-detail__text">{prediction || TA.rasi.noPrediction}</p>}
          </>
        )}
      </div>

      {data && <SourceNote source={data.source} />}
      {!data && sky && <SourceNote source={sky.source} />}
    </section>
  );
}
