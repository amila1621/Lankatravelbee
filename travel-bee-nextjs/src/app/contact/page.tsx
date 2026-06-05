import { Metadata } from 'next';
import Contact from '@/components/pages/contact';

export const metadata: Metadata = {
  title: 'Contact Lanka Travel Bee | Book Your Sri Lanka Tour',
  description: 'Get in touch with Lanka Travel Bee for your Sri Lanka travel needs. We are here to help plan your perfect trip.',
  alternates: {
    canonical: 'https://lankatravelbee.com/contact',
  },
};

export default function ContactPage() {
  return <Contact />;
}