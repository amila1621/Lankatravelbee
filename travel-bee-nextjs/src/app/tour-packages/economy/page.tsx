import { Metadata } from 'next';
import EconomyTours from '@/components/pages/tour-packages/economy';

export const metadata: Metadata = {
  title: 'Economy Tour Packages - Lanka Travel Bee',
  description: 'Affordable Sri Lanka tour packages that offer great value without compromising on the experience.',
};

export default function EconomyToursPage() {
  return <EconomyTours />;
}