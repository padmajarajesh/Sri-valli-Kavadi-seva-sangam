import { Routes, Route } from 'react-router-dom';
import RootLayout from './layouts/RootLayout.jsx';
import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import GalleryPage from './pages/GalleryPage.jsx';
import OurTeamPage from './pages/OurTeamPage.jsx';
import EventsPage from './pages/EventsPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import PlaceholderPage from './pages/PlaceholderPage.jsx';

export default function App() {
  return (
    <Routes>
      {/* RootLayout wraps every page: header, footer, garlands, preloader and the audio player */}
      <Route element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="our-team" element={<OurTeamPage />} />
        {/* No longer in the navigation; kept so any existing links still resolve */}
        <Route path="lord-murugan" element={<PlaceholderPage title="Lord Murugan" />} />
        <Route path="arupadai-veedu" element={<PlaceholderPage title="Arupadai Veedu" />} />
        <Route path="events" element={<EventsPage />} />
        <Route path="gallery" element={<GalleryPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route
          path="*"
          element={<PlaceholderPage title="Page Not Found" message="Sorry, we couldn't find that page." />}
        />
      </Route>
    </Routes>
  );
}
