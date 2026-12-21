import type { Metadata } from 'next';
import { AccountPage } from '../../../features/auth/AccountPage';

export const metadata: Metadata = { title: 'My Profile', robots: { index: false, follow: false } };

export default function ProfilePage() {
  return <AccountPage section="profile" />;
}
