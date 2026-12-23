import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { WebsiteCheckout } from '../../../../components/booking/WebsiteCheckout';
import { isLiveEventId } from '../../../../data/liveEvents';

export const metadata = { title: 'Ticketwale Checkout', robots: { index: false } };

export default async function CheckoutPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isLiveEventId(slug)) notFound();
  return <Suspense fallback={<p role="status">Loading checkout…</p>}><WebsiteCheckout eventId={slug} /></Suspense>;
}
