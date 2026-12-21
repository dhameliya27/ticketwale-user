import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { Skeleton } from '@mui/material';
import { getCatalog, getItem } from '../../data/catalog';
import { BookingFlow } from './BookingFlow';
import { Checkout } from './Checkout';

export const bookingParams = (sports: boolean) => getCatalog().filter(({ section }) => (section === 'sports') === sports).map(({ slug }) => ({ slug }));
export type BookingRouteProps = { params: Promise<{ slug: string }> };

export async function BookingRoute({ params, sports = false, checkout = false }: BookingRouteProps & { sports?: boolean; checkout?: boolean }) {
  const item = getItem((await params).slug);
  if (!item || (item.section === 'sports') !== sports) notFound();
  return checkout ? <Suspense fallback={<Skeleton variant="rounded" height={380} aria-label="Loading booking preview" />}><Checkout item={item} /></Suspense> : <BookingFlow item={item} />;
}
