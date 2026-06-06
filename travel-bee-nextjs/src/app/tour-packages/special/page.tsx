import { Metadata } from 'next';
import { generateSEOMetadata } from '@/components/common/SEOHead';
import SpecialTours from '@/components/pages/tour-packages/special';

export const metadata: Metadata = generateSEOMetadata({
  title: 'Special Tour Packages Sri Lanka | Unique Curated Experiences - Lanka Travel Bee',
  description: 'Unique Sri Lanka tour packages for wildlife, wellness, honeymoons, and cultural immersion. Special interest itineraries from Lanka Travel Bee, Negombo.',
  url: 'https://lankatravelbee.com/tour-packages/special',
});

export default function SpecialToursPage() {
  return (
    <>
      <SpecialTours />
      <div className="max-w-4xl mx-auto px-6 py-12 border-t border-gray-100">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Special Interest Tour Packages in Sri Lanka</h1>
        <p className="text-gray-600 mb-4">
          Sri Lanka is a compact island with extraordinary variety. In a single two-week journey you can track leopards in Yala&apos;s dry-zone scrub, photograph the misty highlands of Horton Plains, swim with blue whales off Mirissa, meditate in a centuries-old Buddhist monastery, and learn to cook a proper Sri Lankan curry. This density of experience makes the island exceptionally well-suited to special interest travel — where the destination is built around a passion, not a postcard checklist.
        </p>
        <p className="text-gray-600 mb-4">
          Lanka Travel Bee&apos;s special interest packages cover several distinct interests. Wildlife tours focus on the southern and eastern national parks — Yala, Udawalawe, Kumana, and Wilpattu — with expert naturalist guides and early-morning safari timings that maximise wildlife encounters. Birdwatching tours target Sri Lanka&apos;s 34 endemic species, with itineraries timed to the November–April resident season and incorporating the key habitats of Sinharaja, Horton Plains, and the lagoons around Mannar.
        </p>
        <p className="text-gray-600 mb-4">
          Honeymoon packages combine the romance of the southern beaches — Tangalle, Mirissa, Unawatuna — with private villa stays, candlelit dinners, whale-watching day trips, and inland excursions to tea country. Photography tours are guided by our team with knowledge of the best light conditions, locations, and cultural access, including village homestay nights and permission-based portrait photography sessions.
        </p>
        <p className="text-gray-600">
          All special interest packages are private and fully customisable. If your interest is not listed above — textile study, history, diving, cycling — contact our team and we will design a programme around it.
        </p>
      </div>
    </>
  );
}