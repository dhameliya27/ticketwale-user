import type { Metadata } from 'next';
import { AuthEntry } from '../../features/auth/AuthEntry';

export const metadata: Metadata = { title: 'Account Verification', robots: { index: false, follow: false } };

export default function VerificationPage() {
  return <AuthEntry />;
}
