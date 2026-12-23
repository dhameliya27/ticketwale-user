import { notFound } from 'next/navigation';
import { LiveEventDetail } from '../../../components/discovery/LiveEventDetail';
import { isLiveEventId } from '../../../data/liveEvents';

export const metadata = { title: 'Choose Tickets', robots: { index: false } };

export default async function BookPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isLiveEventId(slug)) notFound();
  return <LiveEventDetail id={slug} standalone />;
}
