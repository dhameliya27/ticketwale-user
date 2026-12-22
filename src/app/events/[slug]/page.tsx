import { notFound } from 'next/navigation';
import { detailMetadata, detailSlugs, ItemDetail } from '../../../components/discovery/ItemDetail';
import { getItem } from '../../../data/catalog';
import { LiveEventDetail } from '../../../components/discovery/LiveEventDetail';
import { isLiveEventId } from '../../../data/liveEvents';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return detailSlugs(false); }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (isLiveEventId(slug)) return { title: 'Event Details' };
  const item = getItem(slug);
  return detailMetadata(item?.section === 'sports' ? undefined : item);
}

export default async function EventDetailPage({ params }: Props) {
  const { slug } = await params;
  if (isLiveEventId(slug)) return <LiveEventDetail id={slug} />;
  const item = getItem(slug);
  if (!item || item.section === 'sports') notFound();
  return <ItemDetail item={item} />;
}
