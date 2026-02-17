import { Suspense } from 'react';
import RequestQuoteNew from '@/components/pages/request-quote/RequestQuoteNew';

export default function RequestQuotePage() {
  return (
    <Suspense>
      <RequestQuoteNew />
    </Suspense>
  );
}