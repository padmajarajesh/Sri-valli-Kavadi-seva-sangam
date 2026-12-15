import { Link } from 'react-router-dom';
import { NAV_LINKS, SANGAM_NAME } from '../data/siteContent.js';
import velIcon from '../assets/icons/vel-icon.png';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <img src={velIcon} alt="" width="96" height="96" className="site-footer__vel" />
          <div>
            <p className="site-footer__name">{SANGAM_NAME}</p>
            <p className="site-footer__greeting">Vetrivel Muruganukku Arohara</p>
          </div>
        </div>

        <nav className="site-footer__nav" aria-label="Footer">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="site-footer__copy">
        &copy; {year} {SANGAM_NAME}. All rights reserved.
      </p>
    </footer>
  );
}
