import { catalog, getCatalog, getItem, type CatalogItem } from '../../data/catalog';

interface FeaturedSlide {
  item: CatalogItem;
  image: string;
  alt: string;
  tags: string[];
}

const slideArt = [
  {
    slug: 'the-grand-musical-night',
    image: '/images/hero/navratri.webp',
    alt: 'The OG Navshakti festival performers',
    tags: ['Featured', 'Live in Surat', 'Comedy'],
  },
  {
    slug: 'shubh-arambh-disco-dandiya',
    image: '/images/events/shubh-arambh-banner.webp',
    alt: 'Shubh Arambh Disco Dandiya festival',
    tags: ['Featured', 'Live in Surat', 'Music'],
  },
  {
    slug: 'dandiya-nights',
    image: '/images/hero/navratri.webp',
    alt: 'Dandiya Nights festival performers',
    tags: ['Featured', 'Live in Surat', 'Festival'],
  },
];

export const featuredSlides: FeaturedSlide[] = slideArt.flatMap((detail) => {
  const item = getItem(detail.slug, 'events');
  return item ? [{ ...detail, item }] : [];
});

export const experienceFeatures = [
  {
    key: 'events',
    title: 'Discover events',
    accent: 'near you',
    cta: 'Explore events',
    href: '/events',
    image: '/images/home/discover-event.png',
    color: '#f6a65a',
  },
  {
    key: 'sports',
    title: 'Find your',
    accent: 'next game',
    cta: 'Explore sports',
    href: '/sports',
    image: '/images/home/f-y-next-game.png',
    color: '#a8d938',
  },
];

export const experienceShortcuts = [
  { label: 'Movies', href: '/movies', image: '/images/home/camra.svg', color: '#ff8a6b' },
  { label: 'Concerts', href: '/events?category=Music', image: '/images/home/consart.svg', color: '#b6e04a' },
  { label: 'Comedy Shows', href: '/events?category=Comedy', image: '/images/home/comady.svg', color: '#c9a8f5' },
  { label: 'Workshops', href: '/experiences?category=Workshops', image: '/images/home/idia.svg', color: '#7cc0ea' },
];

export const trending = [
  { slug: 'the-grand-musical-night', poster: '/images/events/poster.png' },
  { slug: 'shubh-arambh-disco-dandiya', poster: '/images/events/poster-two.png' },
].flatMap(({ slug, poster }) => {
  const item = getItem(slug, 'events');
  return item ? [{ item, poster }] : [];
});

export const organizers = [
  { name: 'Glow night events', image: '/images/organizers/glow.png' },
  { name: 'Memontra', image: '/images/organizers/momentra.png' },
  { name: 'Emiep', image: '/images/organizers/amiep.png' },
  { name: 'Green Origin Events', image: '/images/organizers/evergreen.png' },
  { name: 'Tempo Events', image: '/images/organizers/tempo.png' },
].map((organizer) => ({
  ...organizer,
  count: catalog.filter((item) => item.organizer.toLowerCase() === organizer.name.toLowerCase()).length,
}));

export const artists = [
  { name: 'Seedhe Maut', genre: 'Hip-hop/Rap', followers: '2.5m', image: '/images/artists/seedhe-maut.webp', tone: '#3d5c8a' },
  { name: 'Young Stunners', genre: 'Hip-hop/Rap', followers: '2.5m', image: '/images/artists/young-stunners.webp', tone: '#c4120f' },
  { name: '21 Savage', genre: 'Hip-hop/Rap', followers: '2.5m', image: '/images/artists/21-savage.webp', tone: '#0f5a4c' },
  { name: 'Samay Raina', genre: 'Standup Comedy', followers: '2.5m', image: '/images/artists/samay-raina.webp', tone: '#5a1f1b' },
  { name: 'Kendrick Lamar', genre: 'Hip-hop/Rap', followers: '2.5m', image: '/images/artists/kendrick-lamar.webp', tone: '#6a5442' },
];

export const venueSports = ['Football', 'Cricket', 'Badminton', 'Pickleball', 'Padel'];
export const venues = getCatalog('sports').filter((venue) => venue.city === 'Surat');

export const hotEvents = ['tech-innovation-conference', 'shubh-arambh-disco-dandiya', 'dandiya-nights'].flatMap((slug) => {
  const item = getItem(slug, 'events');
  return item ? [item] : [];
});

export const upcoming = [
  { label: 'Today', slugs: ['the-grand-musical-night'] },
  { label: 'Tomorrow', slugs: ['shubh-arambh-disco-dandiya', 'acoustic-evenings-live', 'stand-up-saturday'] },
  { label: 'This weekend', slugs: ['dandiya-nights', 'pottery-workshop', 'makers-clay-lab'] },
].map(({ label, slugs }) => ({
  label,
  items: slugs.flatMap((slug) => {
    const item = getItem(slug);
    return item ? [item] : [];
  }),
}));

export const upcomingPoster = '/images/events/shubh-arambh-poster.png';
