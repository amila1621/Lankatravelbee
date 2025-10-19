import { Metadata } from 'next';
import About from '@/components/pages/about';

export const metadata: Metadata = {
  title: 'About Us - Lanka Travel Bee',
  description: 'Learn about Lanka Travel Bee and our commitment to providing exceptional Sri Lanka travel experiences.',
};

export default function AboutPage() {
  return <About />;
}