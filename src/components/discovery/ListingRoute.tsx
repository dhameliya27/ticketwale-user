import { Suspense } from 'react';
import type { ListingSection } from '../../data/discovery';
import { ListingSkeleton } from './Listing';
import { LiveCatalogue } from './LiveEvents';

export function ListingRoute({ section }: { section: ListingSection }) {
  return <Suspense fallback={<ListingSkeleton />}><LiveCatalogue section={section} /></Suspense>;
}
