import { Metadata } from 'next';
import { generateSEOMetadata } from '@/components/common/SEOHead';
import ValueTours from '@/components/pages/tour-packages/value';

export const metadata: Metadata = generateSEOMetadata({
  title: 'Value Tour Packages Sri Lanka | Comfort & Affordability - Lanka Travel Bee',
  description: 'Value Sri Lanka tour packages balancing comfort and cost. Mid-range hotels, private guides, and personalised itineraries from Lanka Travel Bee.',
  url: 'https://lankatravelbee.com/tour-packages/value',
});

export default function ValueToursPage() {
  return (
    <>
      <ValueTours />
      <div className="max-w-4xl mx-auto px-6 py-12 border-t border-gray-100">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Value Tour Packages in Sri Lanka</h1>
        <p className="text-gray-600 mb-4">
          Value travel sits in the comfortable middle ground between budget and luxury — private transport, a dedicated guide, and mid-range hotels with swimming pools and air conditioning, without the premium of a five-star itinerary. For most visitors to Sri Lanka, the value tier offers the best balance: you don&apos;t share your guide or vehicle, the hotels are reliably comfortable, and the cost remains sensible for a two-week family holiday or couples trip.
        </p>
        <p className="text-gray-600 mb-4">
          Lanka Travel Bee&apos;s value packages use properties from the three-star and boutique mid-range category. Typical examples include eco-lodges near Sinharaja, colonial-era hotels in Galle, hilltop bungalows in Ella, and family-run hotels in Kandy with mountain views. All properties include breakfast; many include dinner on a half-board basis.
        </p>
        <p className="text-gray-600 mb-4">
          Every value package includes a private, dedicated English-speaking guide for the full duration of the tour, a private air-conditioned vehicle with an experienced driver, all entrance fees to listed sites, and 24/7 support from our Negombo office. The itineraries are flexible — we can adjust the order of destinations, extend stays at locations you love, or add optional excursions such as cooking classes, snorkelling, whale watching, or cycling tours.
        </p>
        <p className="text-gray-600">
          Value packages start from 7 days and can extend to 21 days for a full island circuit. Contact us with your preferred travel dates and we will send you a detailed day-by-day itinerary and transparent pricing.
        </p>
      </div>
    </>
  );
}