import { Metadata } from 'next';
import { generateSEOMetadata } from '@/components/common/SEOHead';
import Contact from '@/components/pages/contact';

export const metadata: Metadata = generateSEOMetadata({
  title: 'Book Your Sri Lanka Tour | Contact Lanka Travel Bee',
  description: 'Reach Lanka Travel Bee in Negombo. Call +94774087251, email us, or fill in the form to plan your Sri Lanka holiday.',
  url: 'https://lankatravelbee.com/contact',
});

export default function ContactPage() {
  return <Contact />;
}