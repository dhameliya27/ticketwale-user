import { Suspense } from 'react';
import { getCatalog } from '../../data/catalog';
import type { ListingSection } from '../../data/discovery';
import { Listing, ListingSkeleton } from './Listing';

export function ListingRoute({ section }: { section: ListingSection }) {
  return <Suspense fallback={<ListingSkeleton />}><Listing section={section} items={getCatalog(section)} /></Suspense>;
}
