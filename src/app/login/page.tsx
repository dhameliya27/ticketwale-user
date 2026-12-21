import type { Metadata } from 'next';
import { SignInPreview } from '../../components/auth/SignInPreview';

export const metadata: Metadata = { title: 'Sign In', description: 'Preview the Ticketwale sign-in screen.' };

export default function LoginPage() {
  return <SignInPreview />;
}
