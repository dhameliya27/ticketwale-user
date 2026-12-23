import { notFound, redirect } from 'next/navigation';
import { isLiveEventId } from '../../../../data/liveEvents';

export default async function SportBookPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isLiveEventId(slug)) notFound();
  redirect('/book/' + slug);
}
