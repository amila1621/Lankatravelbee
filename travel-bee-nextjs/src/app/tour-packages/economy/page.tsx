import { Metadata } from 'next';
import { generateSEOMetadata } from '@/components/common/SEOHead';
import EconomyTours from '@/components/pages/tour-packages/economy';

export const metadata: Metadata = generateSEOMetadata({
  title: 'Budget Tour Packages Sri Lanka | Economy & Affordable Travel - Lanka Travel Bee',
  description: 'Sri Lanka budget tour packages covering all the highlights at affordable prices. Economy guesthouses, shared guides, and flexible itineraries from Lanka Travel Bee in Negombo.',
  url: 'https://lankatravelbee.com/tour-packages/economy',
});

export default function EconomyToursPage() {
  return (
    <>
      <EconomyTours />
      <div className="max-w-4xl mx-auto px-6 py-12 border-t border-gray-100">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Budget &amp; Economy Tour Packages in Sri Lanka</h1>
        <p className="text-gray-600 mb-4">
          Sri Lanka is one of Asia&apos;s most rewarding destinations on a budget. The island&apos;s efficient rail network, abundant guesthouses, and affordable street food mean that a well-planned budget tour delivers experiences that rival far more expensive destinations. Lanka Travel Bee&apos;s economy packages are designed for independent-minded travellers who want structure and safety without luxury price tags.
        </p>
        <p className="text-gray-600 mb-4">
          Our economy packages use clean, centrally located guesthouses and family-run hotels — properties we have worked with for years and trust to look after our guests. Accommodation is twin or double room with private bathroom and breakfast included. Transport between destinations uses our network of local drivers operating comfortable, well-maintained vehicles. Group sizes are kept small, typically 2–8 travellers.
        </p>
        <p className="text-gray-600 mb-4">
          Guides on economy packages are shared across small groups, which keeps costs down without compromising quality. Our guides speak clear English, carry first aid training, and know every site on the route intimately. Activities and entry fees for the main attractions are included; only personal spending and optional extras fall outside the package cost.
        </p>
        <p className="text-gray-600">
          These packages cover the most popular circuits: the Cultural Triangle (Sigiriya, Dambulla, Anuradhapura), the Scenic Hill Country (Ella, Nuwara Eliya, Kandy), and the Southern Coast (Galle, Mirissa, Unawatuna). Multi-region packages combining several zones are also available. All depart from and return to Negombo or Colombo airport for convenience.
        </p>
      </div>
    </>
  );
}