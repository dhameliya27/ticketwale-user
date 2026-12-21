import type { Metadata } from 'next';
import { PolicyPage } from '../../../components/info/PolicyPage';

export const metadata: Metadata = { title: 'Refund Policy', description: 'Read the Ticketwale refund policy.' };

export default function RefundPolicyPage() {
  return <PolicyPage id="refund-policy" />;
}
