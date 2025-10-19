import { Metadata } from 'next';
import TourPackages from '@/components/pages/tour-packages';
import { generateSEOMetadata } from '@/components/common/SEOHead';

export const metadata: Metadata = generateSEOMetadata({
  title: 'Sri Lanka Tour Packages - Economy, Luxury & Custom Tours',
  description: 'Explore our comprehensive Sri Lanka tour packages. From budget-friendly economy tours to luxury experiences and custom itineraries. Cultural sites, wildlife safaris, beach holidays and more.',
  keywords: 'Sri Lanka tour packages, economy tours, luxury tours, custom tours, cultural tours, wildlife safari, beach holidays, honeymoon packages, adventure tours, heritage tours, tea country tours',
  url: 'https://lankatravelbee.com/tour-packages',
  type: 'website',
});

export default function TourPackagesPage() {
  return <TourPackages />;
}