import Hero from '../components/Hero.jsx';
import AboutPreview from '../components/home/AboutPreview.jsx';
import ArupadaiVeedu from '../components/home/ArupadaiVeedu.jsx';
import DevotionalActivities from '../components/home/DevotionalActivities.jsx';
import GalleryPreview from '../components/home/GalleryPreview.jsx';
import ContactPreview from '../components/home/ContactPreview.jsx';

// Homepage: a short devotional landing page. Detailed content lives on its own pages.
export default function HomePage() {
  return (
    <main>
      <Hero />
      <AboutPreview />
      <ArupadaiVeedu />
      <DevotionalActivities />
      <GalleryPreview />
      <ContactPreview />
    </main>
  );
}
