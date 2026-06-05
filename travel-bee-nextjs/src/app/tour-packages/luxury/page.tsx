import { Metadata } from 'next';
import LuxuryTours from '@/components/pages/tour-packages/luxury';

export const metadata: Metadata = {
  title: 'Luxury Tour Packages Sri Lanka | Premium Travel Experiences - Lanka Travel Bee',
  description: 'Premium Sri Lanka tour packages offering the finest accommodations and exclusive experiences.',
  alternates: {
    canonical: 'https://lankatravelbee.com/tour-packages/luxury',
  },
};

export default function LuxuryToursPage() {
  return <LuxuryTours />;
}