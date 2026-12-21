export type CatalogSection = 'events' | 'movies' | 'sports' | 'experiences';

export interface OrganizerProfile {
  id: string;
  logo?: string;
  contact_person?: string;
  contact_email?: string;
  contact_phone?: string;
  t_c?: string;
  notes?: string;
  status?: string;
}

export interface CatalogItem {
  id: string;
  slug: string;
  title: string;
  section: CatalogSection;
  category: string;
  city: string;
  venue: string;
  address: string;
  poster: string;
  banner: string;
  detailBanner?: string;
  gallery: string[];
  startsAt: string;
  when: string;
  price: number;
  available: boolean;
  organizer: string;
  organizerLogo?: string;
  description: string[];
  duration: string;
  tags: string[];
  rating: number;
  reviews: number;
  language?: string;
  format?: string;
  showtime?: string;
  experienceType?: string;
  ticketOptions: { id: string; name: string; price: number; quantity: number }[];
}

export const cities = [
  { name: 'Surat', state: 'Gujarat' }, { name: 'Ahmedabad', state: 'Gujarat' },
  { name: 'Baroda', state: 'Gujarat' }, { name: 'Rajkot', state: 'Gujarat' },
  { name: 'Navsari', state: 'Gujarat' }, { name: 'Dhuva', state: 'Gujarat' },
  { name: 'Mumbai', state: 'Maharashtra' }, { name: 'Delhi', state: 'Delhi' },
  { name: 'Pune', state: 'Maharashtra' }, { name: 'Bengaluru', state: 'Karnataka' },
];

type Sample = Pick<CatalogItem, 'slug' | 'title' | 'section' | 'category' | 'city' | 'venue' | 'startsAt' | 'price' | 'description'> &
  Partial<Omit<CatalogItem, 'id' | 'ticketOptions'>>;

const festival = '/images/hero/navratri.webp';
const disco = '/images/events/shubh-arambh-banner.webp';
const turf = '/images/events/turf.webp';
const movie = '/images/events/chhaava.webp';
const pottery = '/images/events/pottery.webp';
const defaultArt = { events: festival, movies: movie, sports: turf, experiences: pottery };

const samples: Sample[] = [
  { slug: 'the-grand-musical-night', title: 'The Grand Musical Night', section: 'events', category: 'Music', city: 'Surat',
    venue: 'Nilgiri, Mangal Nagar, Limbayat', startsAt: '2026-10-22T20:20:00+05:30', price: 799, poster: '/images/events/dandiya-poster.webp',
    banner: festival, detailBanner: disco, gallery: ['/images/events/shubh-arambh-poster.png'], rating: 4.84, reviews: 289,
    organizer: 'Emiep', organizerLogo: '/images/organizers/amiep.png', tags: ['Featured', 'Live in Surat', 'Music'],
    description: ['Dandiya Dhamaal 2026 ft. Sapna Choudhary', 'Three evenings of Garba, live music and festive performances, with a dance floor and food stalls. Doors open at 6 PM.'] },
  { slug: 'shubh-arambh-disco-dandiya', title: 'Shubh Arambh Disco Dandiya', section: 'events', category: 'Festivals', city: 'Surat',
    venue: 'Sardar Vallabhbhai Patel Indoor Stadium', startsAt: '2026-10-23T19:00:00+05:30', price: 999,
    poster: '/images/events/poster.png', banner: disco, gallery: [festival], organizer: 'Glow night events',
    organizerLogo: '/images/organizers/glow.png', tags: ['Featured', 'Live in Surat', 'Music'], rating: 4.8, reviews: 289,
    description: ['A night of disco dandiya with live music and Garba at the indoor stadium. Bring your friends for dancing and festive food.'] },
  { slug: 'dandiya-nights', title: "Noida’s Most Exciting Dandiya Nights", section: 'events', category: 'Festivals', city: 'Surat',
    venue: 'Ikigai Farm', startsAt: '2026-10-24T18:30:00+05:30', price: 599, poster: '/images/events/poster-two.png', banner: festival,
    organizer: 'Tempo Events', tags: ['Featured', 'Live in Surat', 'Festival'], rating: 4.6, reviews: 143,
    description: ['An outdoor evening with dandiya, local food stalls and a live dance programme.'] },
  { slug: 'tech-innovation-conference', title: 'Tech Innovation Conference', section: 'events', category: 'Workshops', city: 'Bengaluru',
    venue: 'Silicon Valley Convention Center', startsAt: '2026-10-26T10:00:00+05:30', price: 450, organizer: 'Maria Lopez',
    description: ['Meet local makers and hear short talks on product design, engineering and creative technology.'] },
  { slug: 'acoustic-evenings-live', title: 'Acoustic Evenings Live', section: 'events', category: 'Music', city: 'Surat',
    venue: 'Rangoli Garden, Vesu', startsAt: '2026-10-23T19:30:00+05:30', price: 650, organizer: 'Memontra',
    description: ['An intimate outdoor lineup of acoustic sets by local musicians.'] },
  { slug: 'stand-up-saturday', title: 'Stand-up Saturday Preview', section: 'events', category: 'Comedy', city: 'Surat',
    venue: 'The Gateway Hall, Adajan', startsAt: '2026-10-23T21:00:00+05:30', price: 350, organizer: 'Tempo Events',
    description: ['An evening of fresh stand-up sets from local performers.'], available: false },
  { slug: 'neon-garba-night', title: 'Neon Garba Night', section: 'events', category: 'Festivals', city: 'Ahmedabad',
    venue: 'Lal Darwaja Grounds', startsAt: '2026-10-24T20:00:00+05:30', price: 800, organizer: 'Glow night events',
    description: ['Live percussion and community Garba at the grounds.'] },
  { slug: 'makers-market', title: 'Sunday Farmers & Makers Market', section: 'events', category: 'Food & Drink', city: 'Ahmedabad',
    venue: 'Riverfront Plaza', startsAt: '2026-10-25T10:00:00+05:30', price: 300, organizer: 'Green Origin Events',
    description: ['Browse produce and handmade goods at an outdoor market with food stalls and demonstrations.'] },
  { slug: 'chhaava-hindi-evening', title: 'Chhaava', section: 'movies', category: 'Action', city: 'Surat',
    venue: 'PVR, VR Mall', startsAt: '2026-10-23T18:30:00+05:30', price: 250, language: 'Hindi', format: '2D', showtime: 'Evening',
    tags: ['Historical Action', 'UA 16+'], description: ['A film about the life and reign of Chhatrapati Sambhaji Maharaj. Hindi evening screening.'] },
  { slug: 'chhaava-hindi-afternoon', title: 'Chhaava', section: 'movies', category: 'Action', city: 'Ahmedabad',
    venue: 'PVR, Acropolis', startsAt: '2026-10-24T15:00:00+05:30', price: 320, language: 'Hindi', format: 'IMAX', showtime: 'Afternoon',
    tags: ['Historical Action', 'UA 16+'], description: ['An afternoon IMAX screening of the historical drama in Ahmedabad.'] },
  { slug: 'chhaava-telugu-matinee', title: 'Chhaava', section: 'movies', category: 'Drama', city: 'Mumbai',
    venue: 'INOX, CR2', startsAt: '2026-10-25T11:30:00+05:30', price: 280, language: 'Telugu', format: '2D', showtime: 'Morning',
    tags: ['Historical Drama', 'UA 16+'], description: ['A Telugu matinee of the historical drama.'] },
  { slug: 'the-baseline-padel', title: 'The Baseline Padel', section: 'sports', category: 'Padel', city: 'Surat', venue: 'Pal Gam',
    startsAt: '2026-10-24T15:00:00+05:30', price: 1200, experienceType: 'Play yourself', duration: '1 hour', tags: ['Padel', 'Outdoor courts'],
    description: ['Two outdoor courts in Pal Gam offer one-hour padel sessions.', 'Try a court with friends. First-time players can ask about a beginner briefing.'], rating: 4.84, reviews: 289 },
  { slug: 'bandra-turf', title: 'Bandra Turf', section: 'sports', category: 'Football', city: 'Mumbai', venue: 'Bandra sports ground',
    startsAt: '2026-10-23T17:00:00+05:30', price: 900, experienceType: 'Play yourself',
    description: ['Outdoor football turf with evening one-hour slots.'] },
  { slug: 'vesu-football-turf', title: 'Vesu Football Turf', section: 'sports', category: 'Football', city: 'Surat', venue: 'Vesu Sports Centre',
    startsAt: '2026-10-24T18:00:00+05:30', price: 750, experienceType: 'Play yourself',
    description: ['An outdoor football pitch with one-hour slots for small groups.'] },
  { slug: 'surat-cricket-nets', title: 'Surat Cricket Nets', section: 'sports', category: 'Cricket', city: 'Surat', venue: 'Adajan Sports Grounds',
    startsAt: '2026-10-25T16:00:00+05:30', price: 500, experienceType: 'Training & classes',
    description: ['Practice cricket in covered nets with a one-hour session.'] },
  { slug: 'vastral-cricket', title: 'Vastral Cricket Arena', section: 'sports', category: 'Cricket', city: 'Ahmedabad', venue: 'Vastral Sports Park',
    startsAt: '2026-10-24T17:00:00+05:30', price: 650, experienceType: 'Tournaments',
    description: ['A community cricket fixture at Vastral Sports Park.'] },
  { slug: 'adajan-badminton', title: 'Adajan Badminton Courts', section: 'sports', category: 'Badminton', city: 'Surat', venue: 'Adajan Arena',
    startsAt: '2026-10-25T16:00:00+05:30', price: 450, experienceType: 'Training & classes',
    description: ['Indoor badminton courts with a beginner training session.'] },
  { slug: 'pottery-workshop', title: 'Pottery Workshop', section: 'experiences', category: 'Workshops', city: 'Surat', venue: 'Creative Studio',
    startsAt: '2026-10-24T11:00:00+05:30', price: 450, tags: ['Arts & Crafts', 'Hands-on activity'],
    description: ['Work with clay and learn basic wheel techniques in this hands-on ceramics workshop.'] },
  { slug: 'gallery-open-studio', title: 'Gallery Open Studio', section: 'experiences', category: 'Exhibitions', city: 'Delhi', venue: 'Lajpat Nagar Gallery',
    startsAt: '2026-10-25T14:00:00+05:30', price: 300, poster: '/images/categories/exhibitions.webp',
    description: ['See local artists making work and ask about their creative process.'] },
  { slug: 'makers-clay-lab', title: 'Makers Clay Lab', section: 'experiences', category: 'Activities', city: 'Surat', venue: 'Creative Studio',
    startsAt: '2026-10-25T16:00:00+05:30', price: 650, tags: ['Arts & Crafts', 'Hands-on activity'],
    description: ['Make a small hand-built clay object with guidance from the studio.'] },
];

const date = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata', weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true,
});

export const catalog: CatalogItem[] = samples.map((sample) => ({
  id: sample.slug,
  address: sample.venue + ', ' + sample.city + ', India',
  poster: defaultArt[sample.section],
  banner: sample.poster ?? defaultArt[sample.section],
  gallery: [],
  when: date.format(new Date(sample.startsAt)),
  available: true,
  organizer: 'Ticketwale',
  duration: '2 hours',
  tags: [sample.category],
  rating: 0,
  reviews: 0,
  ...sample,
  ticketOptions: [
    { id: 'standard', name: sample.section === 'sports' ? 'Standard slot' : 'Standard | Single Entry', price: sample.price, quantity: sample.available === false ? 0 : 6 },
    { id: 'premium', name: sample.section === 'sports' ? 'Premium slot' : 'Premium | Single Entry', price: sample.price + 250, quantity: sample.available === false ? 0 : 4 },
  ],
}));

export const getCatalog = (section?: CatalogSection) => section ? catalog.filter((item) => item.section === section) : catalog;
export const getItem = (slug: string, section?: CatalogSection) => catalog.find((item) => item.slug === slug && (!section || item.section === section));
export const itemHref = (item: CatalogItem) => (item.section === 'sports' ? '/sports/' : '/events/') + item.slug;
export const bookingHref = (item: CatalogItem) => item.section === 'sports' ? itemHref(item) + '/book' : '/book/' + item.slug;
