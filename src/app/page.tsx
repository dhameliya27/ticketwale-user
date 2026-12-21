import type { Metadata } from 'next';
import { FeaturedHero } from '../components/home/FeaturedHero';
import { HomeSections } from '../components/home/HomeSections';

export const metadata: Metadata = {
  title: 'Explore events, movies, sports & experiences in Surat',
  description: 'Discover live events, movie showtimes, sports venues, and experiences in Surat with Ticketwale.',
  openGraph: {
    title: 'Explore Surat with Ticketwale',
    description: 'Find your next live event, movie, game, or experience in Surat.',
  },
};

export default function HomePage() {
  return (
    <>
      <FeaturedHero />
      <HomeSections />
    </>
  );
}
