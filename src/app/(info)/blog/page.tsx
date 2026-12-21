import type { Metadata } from 'next';
import { BlogIndex } from '../../../components/info/BlogIndex';

export const metadata: Metadata = { title: 'Blog', description: 'Read guides to events, sports and experiences on Ticketwale.' };

export default function BlogPage() {
  return <BlogIndex />;
}
