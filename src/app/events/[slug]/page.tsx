import { notFound } from 'next/navigation';
import { detailMetadata, detailSlugs, ItemDetail } from '../../../components/discovery/ItemDetail';
import { getItem } from '../../../data/catalog';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return detailSlugs(false); }
export async function generateMetadata({ params }: Props) {
  const item = getItem((await params).slug);
  return detailMetadata(item?.section === 'sports' ? undefined : item);
}

export default async function EventDetailPage({ params }: Props) {
  const item = getItem((await params).slug);
  if (!item || item.section === 'sports') notFound();
  return <ItemDetail item={item} />;
}
