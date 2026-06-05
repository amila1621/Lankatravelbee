import { Metadata } from 'next';
import PodiRidePage from '@/components/pages/special-tours/PodiRidePage';

export const metadata: Metadata = {
  title: 'Podi Ride Sri Lanka | Tuk-Tuk Tours & Local Experiences - Lanka Travel Bee',
  description: 'Experience Sri Lanka like never before with our unique Podi Ride adventures. Explore hidden gems and local culture with professional guides.',
  keywords: 'podi ride, sri lanka adventure, local experience, cultural tour, unique travel',
  alternates: {
    canonical: 'https://lankatravelbee.com/special-tours/podi-ride',
  },
  openGraph: {
    title: 'Podi Ride Sri Lanka | Tuk-Tuk Tours & Local Experiences - Lanka Travel Bee',
    description: 'Experience Sri Lanka like never before with our unique Podi Ride adventures.',
    type: 'website',
  },
};

export default function PodiRidePageRoute() {
  return <PodiRidePage />;
}