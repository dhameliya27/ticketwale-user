import { notFound } from 'next/navigation';
import { detailMetadata, detailSlugs, ItemDetail } from '../../../components/discovery/ItemDetail';
import { getItem } from '../../../data/catalog';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return detailSlugs(true); }
export async function generateMetadata({ params }: Props) { return detailMetadata(getItem((await params).slug, 'sports')); }

export default async function SportDetailPage({ params }: Props) {
  const item = getItem((await params).slug, 'sports');
  if (!item) notFound();
  return <ItemDetail item={item} />;
}
