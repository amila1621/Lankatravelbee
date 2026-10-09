import { Metadata } from 'next';
import { Suspense } from 'react';
import { generateSEOMetadata } from '@/components/common/SEOHead';
import RequestQuoteNew from '@/components/pages/request-quote/RequestQuoteNew';

export const metadata: Metadata = generateSEOMetadata({
  title: 'Request a Quote | Plan Your Sri Lanka Tour - Lanka Travel Bee',
  description: 'Request a free personalised quote for your Sri Lanka tour or car rental. Our team will get back to you within 24 hours.',
  url: 'https://lankatravelbee.com/request-quote',
});

export default function RequestQuotePage() {
  return (
    <Suspense>
      <RequestQuoteNew />
    </Suspense>
  );
}