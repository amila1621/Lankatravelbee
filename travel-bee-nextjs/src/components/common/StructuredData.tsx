'use client';

import { generatePageSchema } from '@/utils/structuredData';

interface StructuredDataProps {
  pageType: string;
  data?: Record<string, unknown>;
}

export default function StructuredData({ pageType, data }: StructuredDataProps) {
  const schema = generatePageSchema(pageType, data);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: schema }}
    />
  );
}