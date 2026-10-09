import { Metadata } from 'next';
import { generateSEOMetadata } from '@/components/common/SEOHead';
import FoodTourPage from '@/components/pages/special-tours/FoodTourPage';

export const metadata: Metadata = generateSEOMetadata({
  title: 'Sri Lanka Food Tours | Authentic Cuisine & Street Food Experiences - Lanka Travel Bee',
  description: 'Discover authentic Sri Lankan cuisine with our guided food tours. Taste traditional dishes, street food, and local delicacies across Sri Lanka.',
  keywords: 'sri lanka food tour, culinary experience, local cuisine, traditional food, street food',
  url: 'https://lankatravelbee.com/special-tours/food-tour',
});

export default function FoodTourPageRoute() {
  return <FoodTourPage />;
}