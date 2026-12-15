import SectionHeading from '../components/SectionHeading.jsx';
import VelTimeline from '../components/VelTimeline.jsx';
import { ABOUT_PAGE, ABOUT_PREVIEW, SANGAM_NAME } from '../data/siteContent.js';
import './AboutPage.css';

export default function AboutPage() {
  const { image } = ABOUT_PREVIEW;
  return (
    <main className="about-page">
      <h1 className="visually-hidden">About {SANGAM_NAME}</h1>

      <section className="section section--cream" aria-labelledby="about-intro-title">
        <div className="container about-page__intro">
          <div className="about-page__media">
            <img src={image.src} alt={image.alt} width={image.width} height={image.height} decoding="async" />
          </div>
          <div>
            <SectionHeading id="about-intro-title" kicker="Our Sangam" title="Devotion Through Seva" align="left" />
            {ABOUT_PAGE.intro.map((paragraph) => (
              <p key={paragraph} className="about-page__text">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--sandal" aria-labelledby="journey-title">
        <div className="container">
          <SectionHeading id="journey-title" kicker="Guided by the Vel" title="Our Journey" />
          <VelTimeline items={ABOUT_PAGE.timeline} />
        </div>
      </section>
    </main>
  );
}
