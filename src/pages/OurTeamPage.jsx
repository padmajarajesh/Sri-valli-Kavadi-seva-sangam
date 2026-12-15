import { Users, UserRound } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import ImagePlaceholder from '../components/ImagePlaceholder.jsx';
import Reveal from '../components/Reveal.jsx';
import { SANGAM_NAME } from '../data/siteContent.js';
import { TEAM_INTRO, TEAM_MEMBERS } from '../data/teamData.js';
import './OurTeamPage.css';

function GroupPhoto({ photo }) {
  if (!photo.src) {
    return <ImagePlaceholder label="Team group photograph" icon={Users} ratio="4 / 3" className="team-intro__placeholder" />;
  }
  return (
    <img
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      style={{ aspectRatio: `${photo.width} / ${photo.height}`, objectPosition: photo.position }}
      decoding="async"
    />
  );
}

function MemberPhoto({ member }) {
  if (!member.photo?.src) {
    return <ImagePlaceholder label="Member photograph" icon={UserRound} ratio="4 / 5" />;
  }
  return (
    <img
      src={member.photo.src}
      alt={member.photo.alt || member.name}
      style={{ objectPosition: member.photo.position || 'center 25%' }}
      loading="lazy"
      decoding="async"
    />
  );
}

function TeamMember({ member, index }) {
  // Even positions (1st, 3rd, …): photo left. Odd positions: photo right.
  const side = index % 2 === 0 ? 'photo-left' : 'photo-right';
  const bio = Array.isArray(member.bio) ? member.bio : [member.bio];

  return (
    <Reveal
      as="article"
      className={`team-member team-member--${side}${member.placeholder ? ' team-member--placeholder' : ''}`}
      aria-labelledby={`${member.id}-name`}
    >
      <div className="team-member__photo">
        <MemberPhoto member={member} />
      </div>

      <div className="team-member__info">
        <p className="team-member__designation">{member.designation}</p>
        <h3 id={`${member.id}-name`} className="team-member__name">
          {member.name}
        </h3>
        <span className="team-member__rule" aria-hidden="true" />
        {bio.map((paragraph) => (
          <p key={paragraph} className="team-member__bio">
            {paragraph}
          </p>
        ))}
        {member.responsibilities?.length > 0 && (
          <div className="team-member__duties">
            <h4 className="team-member__duties-title">Responsibilities &amp; Seva</h4>
            <ul>
              {member.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Reveal>
  );
}

export default function OurTeamPage() {
  const { groupPhoto, heading, description } = TEAM_INTRO;

  return (
    <main className="team-page">
      <h1 className="visually-hidden">Our Team: {SANGAM_NAME}</h1>

      {/* Section 1: group photograph and introduction */}
      <section className="team-intro section section--cream" aria-labelledby="team-intro-title">
        <div className="container team-intro__layout">
          <Reveal className="team-intro__photo">
            <GroupPhoto photo={groupPhoto} />
          </Reveal>
          <Reveal className="team-intro__text">
            <SectionHeading id="team-intro-title" kicker={SANGAM_NAME} title={heading} />
            {description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Section 2: individual members, alternating sides */}
      <section className="team-members section section--sandal" aria-labelledby="team-members-title">
        <div className="container">
          <SectionHeading id="team-members-title" kicker="Serving with Devotion" title="Our Members" />
          <div className="team-members__list">
            {TEAM_MEMBERS.map((member, index) => (
              <TeamMember key={member.id} member={member} index={index} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
