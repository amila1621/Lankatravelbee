import { Metadata } from 'next';
import HomePage from '../components/pages/home';
import { generateSEOMetadata } from '../components/common/SEOHead';

export const metadata: Metadata = generateSEOMetadata({
  title: 'Sri Lanka Tour Packages & Car and Driver Hire - Lanka Travel Bee',
  description: 'Experience the wonder of Sri Lanka with our personalized tour packages, professional driver services, and authentic cultural experiences. Book your dream Sri Lankan adventure today!',
  keywords: 'Sri Lanka tours, Sri Lanka travel, Lanka Travel Bee, travel packages, Sri Lanka vacation, Sri Lanka tourism, driver hire, cultural tours, adventure tours, honeymoon packages, wildlife tours, beach holidays, Colombo tours, Kandy tours, Galle tours, tea plantation tours',
  url: 'https://lankatravelbee.com',
  type: 'website',
});

export default function Home() {
  return <HomePage />;
}
