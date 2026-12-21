import type { Metadata } from 'next';
import { AuthEntry } from '../../features/auth/AuthEntry';

export const metadata: Metadata = { title: 'Sign In', description: 'Sign in to Ticketwale.', robots: { index: false, follow: false } };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string | string[] }> }) {
  const { next } = await searchParams;
  return <AuthEntry next={typeof next === 'string' ? next : undefined} />;
}
