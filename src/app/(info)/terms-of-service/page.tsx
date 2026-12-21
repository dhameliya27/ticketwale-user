import type { Metadata } from 'next';
import { PolicyPage } from '../../../components/info/PolicyPage';

export const metadata: Metadata = { title: 'Terms of Service', description: 'Read the Ticketwale terms of service.' };

export default function TermsOfServicePage() {
  return <PolicyPage id="terms-of-service" />;
}
