import type { Metadata } from 'next';
import { AccountPage } from '../../../features/auth/AccountPage';

export const metadata: Metadata = { title: 'My Tickets', robots: { index: false, follow: false } };

export default function TicketsPage() {
  return <AccountPage section="tickets" />;
}
