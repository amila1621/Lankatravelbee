import { Metadata } from 'next';
import WellnessProgramPage from '@/components/pages/special-tours/WellnessProgramPage';

export const metadata: Metadata = {
  title: 'Wellness Programs - Lanka Travel Bee',
  description: 'Rejuvenate your mind and body with our wellness programs in Sri Lanka. Ayurveda, meditation, and spa experiences.',
};

export default function WellnessPage() {
  return <WellnessProgramPage />;
}