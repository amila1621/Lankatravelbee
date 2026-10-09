import { Metadata } from 'next';
import { generateSEOMetadata } from '@/components/common/SEOHead';
import LuxuryTours from '@/components/pages/tour-packages/luxury';

export const metadata: Metadata = generateSEOMetadata({
  title: 'Luxury Tour Packages Sri Lanka | Premium Travel Experiences - Lanka Travel Bee',
  description: 'Premium Sri Lanka tour packages with 5-star resorts, private guides, and exclusive experiences. Curated by Lanka Travel Bee for discerning travellers.',
  url: 'https://lankatravelbee.com/tour-packages/luxury',
});

export default function LuxuryToursPage() {
  return (
    <>
      <LuxuryTours />
      <div className="max-w-4xl mx-auto px-6 py-12 border-t border-gray-100">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Luxury Tour Packages in Sri Lanka</h1>
        <p className="text-gray-600 mb-4">
          Sri Lanka rewards those who travel slowly and stay well. Our luxury tour packages are built around the island&apos;s finest boutique properties — clifftop eco-lodges in the hills above Ella, colonial-era villas in the Galle Fort, tented camps on the boundary of Yala National Park, and Ayurvedic retreats set beside the lagoons of Negombo. Each property is personally vetted by our team before it appears in any itinerary.
        </p>
        <p className="text-gray-600 mb-4">
          Every luxury package includes a dedicated private guide who stays with your group throughout the journey. Unlike shared group tours, your guide adapts the day to your pace — spending longer at a temple that captivates you, arranging a private cooking session with a local family, or coordinating a sunrise jeep safari before the crowds arrive at Yala. This flexibility is the defining characteristic of a Lanka Travel Bee luxury experience.
        </p>
        <p className="text-gray-600 mb-4">
          Standard inclusions across our luxury tier: airport transfers in air-conditioned private vehicles, all accommodation from arrival to departure night, daily breakfast, a private English-speaking guide, national park entry fees, and 24/7 support from our Negombo operations team. Some packages also include select dinners, cooking experiences, or cultural performances — these are detailed in each package description.
        </p>
        <p className="text-gray-600">
          If none of the listed packages match your vision, we also create fully bespoke luxury itineraries from scratch. Contact our team with your travel dates, group size, and interests and we will design something around you.
        </p>
      </div>
    </>
  );
}