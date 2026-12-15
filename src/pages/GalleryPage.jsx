import { useCallback, useMemo, useState } from 'react';
import { MapPin } from 'lucide-react';
import GalleryShowcase from '../components/gallery/GalleryShowcase.jsx';
import TempleRail from '../components/gallery/TempleRail.jsx';
import GalleryMosaic from '../components/gallery/GalleryMosaic.jsx';
import TempleLightbox from '../components/gallery/TempleLightbox.jsx';
import CategoryBadge from '../components/gallery/CategoryBadge.jsx';
import { TEMPLES } from '../data/templeGallery.js';
import './GalleryPage.css';

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'temple', label: 'Temple' },
  { id: 'murugan', label: 'Lord Murugan' },
];

/* Every photo, with its temple's name and place attached */
const ALL_PHOTOS = TEMPLES.flatMap((temple) =>
  temple.images.map((image) => ({ ...image, templeId: temple.id, templeName: temple.name, place: temple.place })),
);

/* "All temples" slideshow: each temple's lead photo */
const LEAD_PHOTOS = TEMPLES.map((temple) => ALL_PHOTOS.find((photo) => photo.templeId === temple.id));

export default function GalleryPage() {
  const [templeId, setTempleId] = useState('all');
  const [category, setCategory] = useState('all');
  const [viewer, setViewer] = useState({ items: [], index: null });

  const temple = TEMPLES.find((t) => t.id === templeId) || null;

  const templePhotos = useMemo(
    () => (temple ? ALL_PHOTOS.filter((photo) => photo.templeId === temple.id) : ALL_PHOTOS),
    [temple],
  );
  const slides = useMemo(() => (temple ? templePhotos : LEAD_PHOTOS), [temple, templePhotos]);
  const wall = useMemo(
    () => templePhotos.filter((photo) => category === 'all' || photo.category === category),
    [templePhotos, category],
  );

  const counts = useMemo(
    () => ({
      all: templePhotos.length,
      temple: templePhotos.filter((p) => p.category === 'temple').length,
      murugan: templePhotos.filter((p) => p.category === 'murugan').length,
    }),
    [templePhotos],
  );

  const chooseTemple = (id) => {
    setTempleId(id);
    setCategory('all');
  };

  // The viewer pages through the list the photo was opened from
  const openFrom = (items) => (photo) => setViewer({ items, index: items.findIndex((p) => p.src === photo.src) });
  const closeViewer = useCallback(() => setViewer((v) => ({ ...v, index: null })), []);
  const setViewerIndex = useCallback(
    (update) => setViewer((v) => ({ ...v, index: typeof update === 'function' ? update(v.index) : update })),
    [],
  );

  return (
    <main className="gallery-page">
      <h1 className="visually-hidden">Temple Gallery: Sacred Abodes of Lord Murugan</h1>

      <GalleryShowcase slides={slides} onOpen={openFrom(slides)} />

      <div className="gallery-picker">
        <TempleRail temples={TEMPLES} selected={templeId} onSelect={chooseTemple} totalCount={ALL_PHOTOS.length} />
      </div>

      <section className="gallery-wall" aria-labelledby="gallery-wall-title">
        <div className="container">
          <div className="gallery-wall__head">
            <div className="gallery-wall__title-block" key={templeId}>
              <h2 id="gallery-wall-title" className="gallery-wall__title">
                {temple ? temple.name : 'All temples'}
              </h2>
              {temple && (
                <p className="gallery-wall__place">
                  <MapPin size={15} aria-hidden="true" />
                  {temple.place}
                </p>
              )}
            </div>

            {counts.murugan > 0 && counts.temple > 0 && (
              <div className="gallery-switch" role="group" aria-label="Show photos">
                {CATEGORIES.map(({ id, label }) => (
                  <button
                    key={id}
                    type="button"
                    className={`gallery-switch__btn${category === id ? ' is-active' : ''}`}
                    aria-pressed={category === id}
                    onClick={() => setCategory(id)}
                  >
                    {id !== 'all' && <CategoryBadge category={id} compact />}
                    {label}
                    <span className="gallery-switch__count">{counts[id]}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <GalleryMosaic key={`${templeId}-${category}`} items={wall} onOpen={openFrom(wall)} showTemple={!temple} />
        </div>
      </section>

      <section className="gallery-credits" aria-label="Photo credits">
        <div className="container">
          <p>
            Photographs by Wikimedia Commons contributors, used under the licences stated on each photo. Open a photo to
            see its photographer and licence.
          </p>
        </div>
      </section>

      <TempleLightbox items={viewer.items} index={viewer.index} onClose={closeViewer} onIndexChange={setViewerIndex} />
    </main>
  );
}
