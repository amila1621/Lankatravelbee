import { Metadata } from 'next';
import CarRentals from '@/components/pages/rent-a-car';
import { generateSEOMetadata } from '@/components/common/SEOHead';

export const metadata: Metadata = generateSEOMetadata({
  title: 'Car Rental with Driver in Sri Lanka - Professional Transportation Services',
  description: 'Hire a car with an experienced driver in Sri Lanka. Economy to luxury vehicles, professional English-speaking drivers, and reliable island-wide service.',
  keywords: 'Sri Lanka car rental, driver hire Sri Lanka, chauffeur service, transportation Sri Lanka, car with driver, airport transfers, wedding cars, luxury car rental, economy car hire, tour transportation',
  url: 'https://lankatravelbee.com/car-rentals',
  type: 'website',
});

export default function CarRentalsPage() {
  return <CarRentals />;
}