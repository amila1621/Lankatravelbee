import { Metadata } from 'next';
import SpecialToursIndex from '@/components/pages/special-tours';

export const metadata: Metadata = {
  title: 'Special Tours Sri Lanka | Wellness, Food & Tuk-Tuk Experiences - Lanka Travel Bee',
  description: 'Discover our special tours and unique experiences in Sri Lanka. Wellness programs, food tours, and more.',
  alternates: {
    canonical: 'https://lankatravelbee.com/special-tours',
  },
};

export default function SpecialToursIndexPage() {
  return <SpecialToursIndex />;
}