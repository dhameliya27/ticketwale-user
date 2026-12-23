import { AccountPage } from '../../../../features/auth/AccountPage';

export const metadata = { robots: { index: false } };

export default async function DetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <AccountPage section="bookings" id={id} />;
}
