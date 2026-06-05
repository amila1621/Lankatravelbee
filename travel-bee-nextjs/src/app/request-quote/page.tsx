import { Metadata } from 'next';
import { Suspense } from 'react';
import RequestQuoteNew from '@/components/pages/request-quote/RequestQuoteNew';

export const metadata: Metadata = {
  title: 'Request a Quote | Plan Your Sri Lanka Tour - Lanka Travel Bee',
  description: 'Request a free personalised quote for your Sri Lanka tour or car rental. Our team will get back to you within 24 hours.',
  alternates: {
    canonical: 'https://lankatravelbee.com/request-quote',
  },
};

export default function RequestQuotePage() {
  return (
    <Suspense>
      <RequestQuoteNew />
    </Suspense>
  );
}