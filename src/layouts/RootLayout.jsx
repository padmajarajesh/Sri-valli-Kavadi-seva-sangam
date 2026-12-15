import { useCallback, useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import FlowerGarlands from '../components/FlowerGarlands.jsx';
import Preloader from '../components/Preloader.jsx';
import AudioPlayer from '../components/AudioPlayer.jsx';
import TamilCalendar from '../components/calendar/TamilCalendar.jsx';
import './RootLayout.css';

/** Scroll to the top on page change, or to #section when the link has a hash. */
function useScrollOnNavigate() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
}

/**
 * Shared layout for every route. It stays mounted while pages change, so the
 * header, footer and the single audio player persist across navigation.
 */
export default function RootLayout() {
  const { pathname } = useLocation();
  useScrollOnNavigate();

  // Preloader: only when the site is first opened on the homepage.
  // Decided once per page load, so in-site navigation never replays it.
  const [preloading, setPreloading] = useState(() => pathname === '/');
  const handlePreloaderFinish = useCallback(() => setPreloading(false), []);

  return (
    <>
      {preloading && <Preloader onFinish={handlePreloaderFinish} />}

      {/* inert: the page can't be clicked, focused or tabbed into while the preloader is up */}
      <div inert={preloading ? '' : undefined}>
        {/* Garlands hang from the top of the header, on the homepage only. */}
        <FlowerGarlands enabled={pathname === '/'}>
          <Header />
          {/* Lotus vine borders run down both edges of the page content (not the header or footer) */}
          <div className={`page-surface${pathname === '/' ? ' page-surface--home' : ''}`}>
            <Outlet />
          </div>
        </FlowerGarlands>
        <Footer />
        <AudioPlayer />
        {/* Floating Tamil calendar (bottom-right), available on every page */}
        <TamilCalendar />
      </div>
    </>
  );
}
