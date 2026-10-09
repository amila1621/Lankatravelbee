import { Metadata } from 'next';
import Sitemap from '@/components/pages/sitemap';

export const metadata: Metadata = {
  title: 'Sitemap - Lanka Travel Bee',
  description: 'Navigate our website easily with our comprehensive sitemap. Find all tour packages, special experiences, and travel services in Sri Lanka.',
  robots: 'index, follow',
};

export default function SitemapPage() {
  return <Sitemap />;
}