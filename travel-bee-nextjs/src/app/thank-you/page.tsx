import { Metadata } from 'next';
import { ThankYou } from '@/components/pages/request-quote/thank-you';

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return <ThankYou />;
}