import type { Metadata } from 'next';
import { PolicyPage } from '../../../components/info/PolicyPage';

export const metadata: Metadata = { title: 'Privacy Policy', description: 'Read the Ticketwale privacy policy.' };

export default function PrivacyPolicyPage() {
  return <PolicyPage id="privacy-policy" />;
}
