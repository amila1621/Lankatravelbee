import { Metadata } from 'next';
import PodiRidePage from '@/components/pages/special-tours/PodiRidePage';

export const metadata: Metadata = {
  title: 'Podi Ride Adventures - Lanka Travel Bee',
  description: 'Experience Sri Lanka like never before with our unique Podi Ride adventures. Explore hidden gems and local culture with professional guides.',
  keywords: 'podi ride, sri lanka adventure, local experience, cultural tour, unique travel',
  openGraph: {
    title: 'Podi Ride Adventures - Lanka Travel Bee',
    description: 'Experience Sri Lanka like never before with our unique Podi Ride adventures.',
    type: 'website',
  },
};

export default function PodiRidePageRoute() {
  return <PodiRidePage />;
}