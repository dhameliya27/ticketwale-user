import { notFound } from 'next/navigation';
import { LiveEventDetail } from '../../../components/discovery/LiveEventDetail';
import { isLiveEventId } from '../../../data/liveEvents';

export const metadata = { title: 'Event Details' };

export default async function EventDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isLiveEventId(slug)) notFound();
  return <LiveEventDetail id={slug} />;
}
