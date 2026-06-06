import { Metadata } from 'next';
import { generateSEOMetadata } from '@/components/common/SEOHead';
import BlogIndex from '@/components/pages/blog';

export const metadata: Metadata = generateSEOMetadata({
  title: 'Sri Lanka Travel Blog | Tips, Guides & Destination Insights - Lanka Travel Bee',
  description: 'Read our latest travel blog posts about Sri Lanka. Tips, guides, and insights for your Sri Lanka adventure.',
  url: 'https://lankatravelbee.com/blog',
});

export default function BlogIndexPage() {
  return <BlogIndex />;
}