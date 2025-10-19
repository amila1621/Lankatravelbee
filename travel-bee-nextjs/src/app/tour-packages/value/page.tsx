import { Metadata } from 'next';
import ValueTours from '@/components/pages/tour-packages/value';

export const metadata: Metadata = {
  title: 'Value Tour Packages - Lanka Travel Bee',
  description: 'Value Sri Lanka tour packages that balance comfort and affordability for the perfect travel experience.',
};

export default function ValueToursPage() {
  return <ValueTours />;
}