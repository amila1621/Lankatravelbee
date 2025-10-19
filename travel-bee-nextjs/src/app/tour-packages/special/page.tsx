import { Metadata } from 'next';
import SpecialTours from '@/components/pages/tour-packages/special';

export const metadata: Metadata = {
  title: 'Special Tour Packages - Lanka Travel Bee',
  description: 'Unique and specially curated Sri Lanka tour packages for extraordinary travel experiences.',
};

export default function SpecialToursPage() {
  return <SpecialTours />;
}