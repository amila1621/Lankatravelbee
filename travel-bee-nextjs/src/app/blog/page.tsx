import { Metadata } from 'next';
import BlogIndex from '@/components/pages/blog';

export const metadata: Metadata = {
  title: 'Blog - Lanka Travel Bee',
  description: 'Read our latest travel blog posts about Sri Lanka. Tips, guides, and insights for your Sri Lanka adventure.',
};

export default function BlogIndexPage() {
  return <BlogIndex />;
}