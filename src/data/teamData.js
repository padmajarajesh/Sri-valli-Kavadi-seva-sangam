/*
 * Our Team page content.
 *
 * Everything here is a PLACEHOLDER until the Sangam supplies the real group
 * photograph, member photographs, names, designations and descriptions.
 * Never publish invented member details.
 *
 * ---------------------------------------------------------------------------
 * HOW TO ADD THE GROUP PHOTOGRAPH
 *   1. Save it as src/assets/images/team/group-photo.jpg (wide landscape).
 *   2. Uncomment the import below and set `src: groupPhoto` in TEAM_INTRO.
 *   3. Set width/height to the photo's real pixel size.
 *
 * HOW TO ADD OR UPDATE A MEMBER
 *   1. Save the photo in src/assets/images/team/members/ (portrait, e.g. 4:5).
 *   2. Import it below, e.g.  import memberName from '../assets/images/team/members/member-name.jpg';
 *   3. Add or edit an entry in TEAM_MEMBERS and set `photo: { src: memberName, alt: '…' }`.
 *   4. Remove `placeholder: true` once the details are confirmed.
 * The photo-left / photo-right layout alternates automatically for any
 * number of members, in the order they appear in the list.
 * ---------------------------------------------------------------------------
 */

// import groupPhoto from '../assets/images/team/group-photo.jpg';

export const TEAM_INTRO = {
  groupPhoto: {
    src: null, // PLACEHOLDER: set to the imported group photograph
    alt: 'Members of Sri Valli Kavadi Seva Sangam together',
    width: 1600,
    height: 900,
    // Which part of the photo to keep in view if it has to be trimmed (keep faces visible)
    position: 'center 35%',
  },
  heading: 'United in Devotion and Service',
  // General description only: no dates, counts, names or achievements.
  description: [
    'Sri Valli Kavadi Seva Sangam is a family of devotees brought together by a shared love for Lord Murugan. We work side by side, offering our time and effort as seva, in the spirit of devotion rather than recognition.',
    'From kavadi preparations and prayer to annadhanam and welcoming every devotee who joins us, each member’s contribution helps our community grow stronger in faith, unity and selfless service.',
  ],
};

/**
 * Each member:
 *   id               unique key
 *   name             full name
 *   designation      role or position in the Sangam
 *   bio              short biography (one or two paragraphs; string or array)
 *   responsibilities list of responsibilities / contributions
 *   photo            { src, alt, position? } or null for a placeholder
 *   placeholder      true while the details are still to be supplied
 */
const placeholderMember = (number) => ({
  id: `member-${number}`,
  name: `Member ${number} — Name to be supplied`,
  designation: 'Designation to be supplied',
  bio: 'A short biography of this member will be added here once it is provided by the Sangam.',
  responsibilities: ['Responsibilities and contributions to be supplied by the Sangam.'],
  photo: null,
  placeholder: true,
});

export const TEAM_MEMBERS = [placeholderMember(1), placeholderMember(2), placeholderMember(3), placeholderMember(4)];
