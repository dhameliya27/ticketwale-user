import type { Metadata } from 'next';
import { SignInPreview } from '../../components/auth/SignInPreview';

export const metadata: Metadata = { title: 'Verification Preview', robots: { index: false, follow: false } };

export default function VerificationPage() {
  return <SignInPreview verification />;
}
