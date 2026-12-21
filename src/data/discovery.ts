import type { CatalogItem } from './catalog';

export type FilterKey = 'category' | 'date' | 'price' | 'language' | 'format' | 'showtime' | 'experienceType' | 'city';
export type ListingSection = CatalogItem['section'];
type Filter = { key: FilterKey; title: string; options: string[] };

const price: Filter = { key: 'price', title: 'Price range', options: ['Under ₹500', '₹500–₹1,000', '₹1,000+'] };
const date: Filter = { key: 'date', title: 'Date', options: ['Today', 'This weekend', 'This week'] };

export const listingContent = {
  events: {
    label: 'Events', description: 'Discover concerts, festivals, comedy shows and experiences happening around you.',
    sidebar: 'Explore events', search: 'Search events, artists or venues', tint: '#5a3a27',
    filters: [{ key: 'category', title: 'Event categories', options: ['Music', 'Sports', 'Comedy', 'Workshops', 'Festivals', 'Theater', 'Food & Drink'] }, date, price],
  },
  movies: {
    label: 'Movies', description: 'Discover the latest movies, explore showtimes and book your next cinema experience.',
    sidebar: 'Find your movie', search: 'Search movies, actors or genres', tint: '#3d3560',
    filters: [{ key: 'language', title: 'Languages', options: ['Hindi', 'Gujarati', 'English', 'Tamil', 'Telugu'] },
      { key: 'category', title: 'Genres', options: ['Action', 'Comedy', 'Drama', 'Thriller', 'Horror', 'Romance', 'Animation'] },
      { key: 'format', title: 'Movie format', options: ['2D', '3D', 'IMAX', '4DX'] },
      { key: 'showtime', title: 'Showtimes', options: ['Morning', 'Afternoon', 'Evening', 'Night'] }],
  },
  sports: {
    label: 'Sports', description: 'Discover live matches, sports tournaments, fitness activities and outdoor adventures near you.',
    sidebar: 'Find your sport', search: 'Search sports, teams or venues', tint: '#25504d',
    filters: [{ key: 'category', title: 'Sports categories', options: ['Cricket', 'Football', 'Badminton', 'Basketball', 'Tennis', 'Running', 'Fitness', 'Adventure'] },
      price, date, { key: 'experienceType', title: 'Experience type', options: ['Live matches', 'Play yourself', 'Tournaments', 'Training & classes', 'Outdoor activities'] }],
  },
  experiences: {
    label: 'Experiences', description: 'Discover unique activities, creative workshops, food adventures and memorable things to do around you.',
    sidebar: 'Find an experience', search: 'Search activities, workshops or venues', tint: '#5c2c40',
    filters: [{ key: 'category', title: 'Experience categories', options: ['Theater', 'Activities', 'Workshops', 'Exhibitions'] }, price, date],
  },
} satisfies Record<ListingSection, { label: string; description: string; sidebar: string; search: string; tint: string; filters: Filter[] }>;

export const eventGuidance = [
  { heading: 'Entry & booking', text: 'Check the event’s entry rules and ticket category before attending.', icon: 'calendar' },
  { heading: 'Cancellation policy', text: 'Check the refund and cancellation policy for this listing.', icon: 'info' },
  { heading: 'Event rules', text: 'The organizer sets age limits, ID requirements and re-entry rules.', icon: 'check' },
  { heading: 'Safety & accessibility', text: 'Check accessibility options with the organizer before travelling.', icon: 'shield' },
  { heading: 'Customer support', text: 'Contact support for questions about the event or booking.', icon: 'info' },
  { heading: 'Venue information', text: 'Check the address, directions and parking before leaving.', icon: 'map' },
] as const;
