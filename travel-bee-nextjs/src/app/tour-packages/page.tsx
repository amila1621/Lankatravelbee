import { Metadata } from 'next';
import TourPackages from '@/components/pages/tour-packages';
import { generateSEOMetadata } from '@/components/common/SEOHead';

export const metadata: Metadata = generateSEOMetadata({
  title: 'Sri Lanka Holiday Packages & Tour Packages | Economy, Luxury & Custom - Lanka Travel Bee',
  description: 'Browse Sri Lanka holiday packages and tour packages for every budget. Economy, value, luxury and custom itineraries departing from Negombo. Cultural sites, wildlife safaris, beach holidays and more.',
  keywords: 'Sri Lanka holiday packages, Sri Lanka tour packages, economy tours, luxury tours, custom tours, cultural tours, wildlife safari, beach holidays, honeymoon packages, adventure tours',
  url: 'https://lankatravelbee.com/tour-packages',
  type: 'website',
});

export default function TourPackagesPage() {
  return (
    <>
      <TourPackages />
      <div className="max-w-4xl mx-auto px-6 py-12 border-t border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Sri Lanka Holiday Packages for Every Budget</h2>
        <p className="text-gray-600 mb-4">
          Lanka Travel Bee offers Sri Lanka holiday packages across four tiers — economy, value, luxury, and special — so every type of traveller can explore the island comfortably and confidently. Whether you are planning a budget-conscious two-week circuit or a tailor-made luxury escape, our packages are built around real itineraries with experienced local drivers and guides.
        </p>
        <p className="text-gray-600 mb-4">
          All Sri Lanka tour packages depart from and return to Negombo or Colombo Airport, making your arrival and departure seamless. Economy and value packages use trusted family-run hotels and guesthouses; luxury packages use boutique resorts and villas with private pools and spa access. Every package includes transport, accommodation, daily breakfast, and guided site visits.
        </p>
        <p className="text-gray-600 mb-4">
          Popular circuits include the Cultural Triangle (Sigiriya, Dambulla, Polonnaruwa), Hill Country (Ella, Nuwara Eliya, Kandy), Southern Coast (Galle, Mirissa, Tangalle), and the East Coast (Arugam Bay, Trincomalee). Multi-region packages combining two or three zones are available and offer the best value for holidays of 10 days or more.
        </p>
        <p className="text-gray-600">
          Use the filters above to browse by budget and duration, or contact us directly to build a custom Sri Lanka holiday package around your dates and interests.
        </p>
      </div>
    </>
  );
}