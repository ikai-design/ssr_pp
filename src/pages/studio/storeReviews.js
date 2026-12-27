import { CHROME_WEB_STORE_URL, LEGAL_ENTITY_PLACEHOLDER } from '../../config';

/**
 * Live Chrome Web Store facts for the homepage.
 * Re-check the listing before changing numbers or quotes.
 * Quotes must stay verbatim, attributed, dated and linked to the store.
 * Photos are local copies of the Chrome Web Store review avatars.
 * Reviewer permission to show names, photos and quotes was confirmed on 27 Dec 2026.
 */
export const STORE_REVIEWS = {
  checkedAt: '2026-12-27',
  rating: 4.9,
  ratingCount: 17,
  users: 377,
  reviewsUrl: `${CHROME_WEB_STORE_URL}/reviews`,
  quotes: [
    {
      name: 'Sasha Malinovska',
      avatar: '/studio/reviewers/sasha-malinovska.jpg',
      role: 'Product Designer',
      date: '2 Dec 2026',
      dateTime: '2026-12-02',
      text: 'Used it for building a product demo in just under 1 min. Super helpful, easy to use. Thank you!',
    },
    {
      name: 'Damian Skotzke',
      avatar: '/studio/reviewers/damian-skotzke.jpg',
      role: 'Product Designer',
      date: '20 May 2026',
      dateTime: '2026-05-20',
      text: 'Easy, quick, and handy. A great companion when recording product, or feature, overviews for the team or customers.',
    },
    {
      name: 'Elena [Olena] Avramenko',
      avatar: '/studio/reviewers/elena-avramenko.jpg',
      role: 'Founder, Modaal',
      date: '29 May 2026',
      dateTime: '2026-05-29',
      text: 'Oh, this is really simple and much better vs Cursorful!',
    },
    {
      name: 'Paul Uvarov',
      avatar: '/studio/reviewers/paul-uvarov.jpg',
      role: 'Product Manager',
      date: '26 May 2026',
      dateTime: '2026-05-26',
      text: 'Use it every day. This is amazing recorder that comes for free! - it feels like a true gift for me.',
    },
  ],
};

export const STORE_MAKER = {
  name: 'Eugene Voroniuk',
  avatar: '/author-avatar.jpg',
  // Reuses existing V2 maker facts. Do not expand into a biography without owner copy.
  note: `Simple Screen Recorder is built by Eugene Voroniuk, an independent product designer in Amsterdam, and published by ${LEGAL_ENTITY_PLACEHOLDER}. It started as a tool for recording his own browser demos and is shaped by feedback from the people who use it.`,
};
