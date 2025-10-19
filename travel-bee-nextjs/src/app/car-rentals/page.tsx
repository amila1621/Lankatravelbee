import { Metadata } from 'next';
import CarRentals from '@/components/pages/rent-a-car';
import { generateSEOMetadata } from '@/components/common/SEOHead';

export const metadata: Metadata = generateSEOMetadata({
  title: 'Car Rental with Driver in Sri Lanka - Professional Transportation Services',
  description: 'Rent a car with experienced driver in Sri Lanka. Reliable, comfortable, and safe transportation for your Sri Lankan adventure. Economy to luxury vehicles available with professional English-speaking drivers.',
  keywords: 'Sri Lanka car rental, driver hire Sri Lanka, chauffeur service, transportation Sri Lanka, car with driver, airport transfers, wedding cars, luxury car rental, economy car hire, tour transportation',
  url: 'https://lankatravelbee.com/car-rentals',
  type: 'website',
});

export default function CarRentalsPage() {
  return <CarRentals />;
}