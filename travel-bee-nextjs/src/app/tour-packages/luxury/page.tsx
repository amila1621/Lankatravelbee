import { Metadata } from 'next';
import LuxuryTours from '@/components/pages/tour-packages/luxury';

export const metadata: Metadata = {
  title: 'Luxury Tour Packages - Lanka Travel Bee',
  description: 'Premium Sri Lanka tour packages offering the finest accommodations and exclusive experiences.',
};

export default function LuxuryToursPage() {
  return <LuxuryTours />;
}