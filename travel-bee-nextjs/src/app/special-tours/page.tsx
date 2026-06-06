import { Metadata } from 'next';
import { generateSEOMetadata } from '@/components/common/SEOHead';
import SpecialToursIndex from '@/components/pages/special-tours';

export const metadata: Metadata = generateSEOMetadata({
  title: 'Special Tours Sri Lanka | Wellness, Food & Tuk-Tuk Experiences - Lanka Travel Bee',
  description: 'Discover our special tours and unique experiences in Sri Lanka. Wellness programs, food tours, and more.',
  url: 'https://lankatravelbee.com/special-tours',
});

export default function SpecialToursIndexPage() {
  return <SpecialToursIndex />;
}