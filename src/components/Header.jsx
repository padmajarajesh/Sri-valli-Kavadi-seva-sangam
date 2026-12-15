import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { House, Info, Users, CalendarDays, Images, Phone, Menu, X } from 'lucide-react';
import velImage from '../assets/images/vel-transparent.png';
import logoImage from '../assets/images/logo/svkss-logo.webp';
import './Header.css';

const NAV_LINKS = [
  { to: '/', label: 'Home', icon: House, end: true },
  { to: '/about', label: 'About Us', icon: Info },
  { to: '/our-team', label: 'Our Team', icon: Users },
  { to: '/events', label: 'Events', icon: CalendarDays },
  { to: '/gallery', label: 'Gallery', icon: Images },
  { to: '/contact', label: 'Contact Us', icon: Phone },
];

const GREETING = 'Vetrivel Muruganukku Arohara';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Close the mobile menu with the Escape key.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header className="site-header">
      {/* ---------- Part 1: Devotional banner ---------- */}
      <div className="site-header__banner">
        <div className="site-header__banner-inner">
          <NavLink to="/" className="site-header__brand" aria-label="Sri Valli Kavadi Seva Sangam, home">
            <span className="site-header__logo">
              <img src={logoImage} alt="" width="320" height="320" decoding="async" />
            </span>
            <span className="site-header__identity">
              <span className="site-header__name">Sri Valli Kavadi Seva Sangam</span>
              <span className="site-header__tagline">Kavadi Seva &middot; Devotion to Lord Murugan</span>
            </span>
          </NavLink>

          <div className="site-header__symbol" aria-hidden="true">
            <span className="site-header__symbol-halo" />
            <img className="site-header__vel" src={velImage} alt="" width="453" height="359" decoding="async" />
          </div>

          <p className="site-header__greeting">
            <span className="site-header__greeting-kicker">Om Saravana Bhava</span>
            <span className="site-header__greeting-text">{GREETING}</span>
          </p>
        </div>
      </div>

      {/* ---------- Part 2: Navigation strip ---------- */}
      <nav className="site-header__nav" aria-label="Main navigation">
        <div className="site-header__nav-bar">
          <span className="site-header__nav-greeting" aria-hidden="true">
            {GREETING}
          </span>
          <button
            type="button"
            className="site-header__toggle"
            aria-expanded={menuOpen}
            aria-controls="site-header-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>

        <div id="site-header-menu" className={`site-header__menu${menuOpen ? ' is-open' : ''}`}>
          <ul className="site-header__links">
            {NAV_LINKS.map(({ to, label, icon: Icon, end }) => (
              <li key={to}>
                <NavLink to={to} end={end} className="site-header__link">
                  <Icon className="site-header__link-icon" size={18} strokeWidth={1.8} aria-hidden="true" />
                  <span>{label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
