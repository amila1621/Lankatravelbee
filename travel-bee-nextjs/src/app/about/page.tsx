import { Metadata } from 'next';
import About from '@/components/pages/about';

export const metadata: Metadata = {
  title: 'Sri Lanka Tour Operator Based in Negombo | About Lanka Travel Bee',
  description: 'Lanka Travel Bee is a Sri Lanka tour operator based in Negombo. Personalised packages, car hire, and guided tours led by local experts.',
  alternates: {
    canonical: 'https://lankatravelbee.com/about',
  },
};

export default function AboutPage() {
  return <About />;
}