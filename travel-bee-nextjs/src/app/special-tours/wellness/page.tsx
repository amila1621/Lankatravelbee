import { Metadata } from 'next';
import WellnessProgramPage from '@/components/pages/special-tours/WellnessProgramPage';

export const metadata: Metadata = {
  title: 'Ayurveda & Wellness Retreats Sri Lanka | Rejuvenation Programmes - Lanka Travel Bee',
  description: 'Rejuvenate your mind and body with our wellness programs in Sri Lanka. Ayurveda, meditation, and spa experiences.',
  alternates: {
    canonical: 'https://lankatravelbee.com/special-tours/wellness',
  },
};

export default function WellnessPage() {
  return <WellnessProgramPage />;
}