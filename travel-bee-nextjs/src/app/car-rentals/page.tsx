import { Metadata } from 'next';
import CarRentals from '@/components/pages/rent-a-car';
import { generateSEOMetadata } from '@/components/common/SEOHead';

export const metadata: Metadata = generateSEOMetadata({
  title: 'Car Hire with Driver Sri Lanka | Private Driver & Car Rental Services - Lanka Travel Bee',
  description: 'Book a car hire with driver in Sri Lanka. Private driver hire, car rental with driver, and airport transfers island-wide. English-speaking licensed drivers from Lanka Travel Bee, Negombo.',
  keywords: 'car hire with driver Sri Lanka, car rental with driver Sri Lanka, private driver Sri Lanka, chauffeur service, driver hire Sri Lanka, airport transfers, tour transportation',
  url: 'https://lankatravelbee.com/car-rentals',
  type: 'website',
});

export default function CarRentalsPage() {
  return (
    <>
      <CarRentals />
      <div className="max-w-4xl mx-auto px-6 py-12 border-t border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Car Hire with Driver in Sri Lanka</h2>
        <p className="text-gray-600 mb-4">
          Hiring a car with a driver is the most practical way to explore Sri Lanka. Unlike self-drive rental, a private driver brings local knowledge, navigates the road network with ease, and handles all logistics — letting you focus entirely on the experience. Lanka Travel Bee offers car hire with driver services across all major tourist circuits, departing from Negombo and Colombo Airport.
        </p>
        <p className="text-gray-600 mb-4">
          Our fleet covers every group size and budget: compact sedans for couples, spacious SUVs for families, and minivans for larger groups. All vehicles are air-conditioned and well-maintained. Drivers are licensed, English-speaking, and experienced in guiding international travellers through the Cultural Triangle, Hill Country, Southern Coast, and East Coast.
        </p>
        <p className="text-gray-600 mb-4">
          Car rental with driver packages can be booked by the day, for multi-day circuits, or as one-way airport transfers. Popular routes include Negombo to Sigiriya, Colombo to Ella, and coastal runs between Galle and Arugam Bay. All packages include fuel and driver accommodation — no hidden costs.
        </p>
        <p className="text-gray-600">
          Contact Lanka Travel Bee with your travel dates and route to receive a tailored quote. We respond to all enquiries within 24 hours.
        </p>
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto px-6 py-12 border-t border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Do you offer self-drive car rental in Sri Lanka?</h3>
            <p className="text-gray-600">
              Lanka Travel Bee does not offer self-drive car rental. All our vehicles come with a professional, English-speaking driver. Sri Lanka&apos;s road conditions, traffic patterns, and driving customs can be challenging for visitors — particularly on mountain roads in Ella and the Hill Country, or on the busy coastal highway between Colombo and Galle. A licensed local driver eliminates that stress entirely, adds insider knowledge of the best stops and routes, and typically works out at a similar or lower total cost than self-drive once you factor in insurance, navigation, and fuel management. We believe car hire with a driver is simply a better experience.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Can I book a private driver for just an airport transfer?</h3>
            <p className="text-gray-600">
              Yes. We offer one-way and return airport transfers from Colombo Bandaranaike International Airport to any destination on the island. Whether you need a single transfer or a full multi-day itinerary, our drivers are available. Contact us with your arrival details and we will arrange everything.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">How do I get a quote for car hire with driver in Sri Lanka?</h3>
            <p className="text-gray-600">
              Use our <a href="/request-quote" className="text-primary underline">Request a Quote</a> form or contact us directly. Pricing depends on the vehicle type, number of days, and your planned route. We respond to all enquiries within 24 hours with a detailed, no-obligation quote.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">What areas of Sri Lanka do your drivers cover?</h3>
            <p className="text-gray-600">
              Our drivers cover the entire island — the Cultural Triangle (Sigiriya, Dambulla, Polonnaruwa), Hill Country (Ella, Nuwara Eliya, Kandy), Southern Coast (Galle, Mirissa, Tangalle), East Coast (Arugam Bay, Trincomalee), and Colombo city tours. All journeys depart from Negombo or Colombo Airport.
            </p>
          </div>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'Do you offer self-drive car rental in Sri Lanka?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Lanka Travel Bee does not offer self-drive car rental. All vehicles come with a professional English-speaking driver. Sri Lanka\'s road conditions and driving customs can be challenging for visitors. A licensed local driver eliminates that stress, adds insider knowledge, and typically works out at a similar or lower total cost than self-drive once you factor in insurance, navigation, and fuel management.',
                },
              },
              {
                '@type': 'Question',
                name: 'Can I book a private driver for just an airport transfer?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes. Lanka Travel Bee offers one-way and return airport transfers from Colombo Bandaranaike International Airport to any destination on the island. Contact us with your arrival details and we will arrange everything.',
                },
              },
              {
                '@type': 'Question',
                name: 'How do I get a quote for car hire with driver in Sri Lanka?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Use the Request a Quote form on our website or contact us directly. Pricing depends on vehicle type, number of days, and your planned route. We respond to all enquiries within 24 hours with a detailed, no-obligation quote.',
                },
              },
              {
                '@type': 'Question',
                name: 'What areas of Sri Lanka do your drivers cover?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Our drivers cover the entire island including the Cultural Triangle (Sigiriya, Dambulla, Polonnaruwa), Hill Country (Ella, Nuwara Eliya, Kandy), Southern Coast (Galle, Mirissa, Tangalle), East Coast (Arugam Bay, Trincomalee), and Colombo city tours. All journeys depart from Negombo or Colombo Airport.',
                },
              },
            ],
          }),
        }}
      />
    </>
  );
}