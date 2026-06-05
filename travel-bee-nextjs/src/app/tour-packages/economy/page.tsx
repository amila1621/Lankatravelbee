import { Metadata } from 'next';
import EconomyTours from '@/components/pages/tour-packages/economy';

export const metadata: Metadata = {
  title: 'Budget & Economy Tour Packages Sri Lanka | Affordable Travel - Lanka Travel Bee',
  description: 'Affordable Sri Lanka tour packages that offer great value without compromising on the experience.',
  alternates: {
    canonical: 'https://lankatravelbee.com/tour-packages/economy',
  },
};

export default function EconomyToursPage() {
  return <EconomyTours />;
}