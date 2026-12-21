import type { Metadata } from 'next';
import { AccountPage } from '../../../features/auth/AccountPage';

export const metadata: Metadata = { title: 'My Bookings', robots: { index: false, follow: false } };

export default function BookingsPage() {
  return <AccountPage section="bookings" />;
}
