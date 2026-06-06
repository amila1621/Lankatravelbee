import { Metadata } from 'next';
import HomePage from '../components/pages/home';
import { generateSEOMetadata } from '../components/common/SEOHead';
import { generateOrganizationSchema, generateWebsiteSchema } from '../utils/structuredData';

export const metadata: Metadata = generateSEOMetadata({
  title: 'Sri Lanka Tour Packages & Car and Driver Hire - Lanka Travel Bee',
  description: 'Personalised Sri Lanka tour packages, car hire with driver, and cultural experiences. Plan your island adventure with Lanka Travel Bee, based in Negombo.',
  keywords: 'Sri Lanka tours, Sri Lanka travel, Lanka Travel Bee, travel packages, Sri Lanka vacation, Sri Lanka tourism, driver hire, Sri Lanka driver hire, Colombo tours, cultural tours, adventure tours, honeymoon packages, wildlife tours, beach holidays, Kandy tours, Galle tours, tea plantation tours',
  url: 'https://lankatravelbee.com',
  type: 'website',
});

export default function Home() {
  const orgSchema = generateOrganizationSchema();
  const webSchema = generateWebsiteSchema();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: orgSchema }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: webSchema }} />
      <HomePage />
    </>
  );
}
