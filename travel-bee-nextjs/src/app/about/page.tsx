import { Metadata } from 'next';
import About from '@/components/pages/about';

export const metadata: Metadata = {
  title: 'About Lanka Travel Bee | Sri Lanka Tour Operator',
  description: 'Learn about Lanka Travel Bee and our commitment to providing exceptional Sri Lanka travel experiences.',
  alternates: {
    canonical: 'https://lankatravelbee.com/about',
  },
};

export default function AboutPage() {
  return <About />;
}