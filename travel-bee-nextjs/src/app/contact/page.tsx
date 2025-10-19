import { Metadata } from 'next';
import Contact from '@/components/pages/contact';

export const metadata: Metadata = {
  title: 'Contact Us - Lanka Travel Bee',
  description: 'Get in touch with Lanka Travel Bee for your Sri Lanka travel needs. We are here to help plan your perfect trip.',
};

export default function ContactPage() {
  return <Contact />;
}