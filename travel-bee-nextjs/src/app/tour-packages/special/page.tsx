import { Metadata } from 'next';
import SpecialTours from '@/components/pages/tour-packages/special';

export const metadata: Metadata = {
  title: 'Special Tour Packages Sri Lanka | Unique Curated Experiences - Lanka Travel Bee',
  description: 'Unique and specially curated Sri Lanka tour packages for extraordinary travel experiences.',
  alternates: {
    canonical: 'https://lankatravelbee.com/tour-packages/special',
  },
};

export default function SpecialToursPage() {
  return <SpecialTours />;
}