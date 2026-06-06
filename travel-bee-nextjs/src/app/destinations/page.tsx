import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Sri Lanka Destinations Guide | Best Places to Visit in Sri Lanka',
  description: 'Explore Sri Lanka\'s best destinations: Sigiriya, Ella, Yala, Galle Fort, Kandy, and Arugam Bay. Expert guides and tours from Lanka Travel Bee, Negombo.',
  alternates: {
    canonical: 'https://lankatravelbee.com/destinations',
  },
  openGraph: {
    title: 'Sri Lanka Destinations Guide | Best Places to Visit',
    description: 'Explore Sri Lanka\'s most iconic destinations with expert guides from Lanka Travel Bee.',
    url: 'https://lankatravelbee.com/destinations',
    type: 'website',
  },
};

const destinations = [
  {
    slug: 'sigiriya',
    name: 'Sigiriya',
    tagline: 'The Eighth Wonder of the World',
    description: 'A 5th-century rock fortress rising 200 metres above the central plains. UNESCO World Heritage Site, ancient frescoes, and some of the finest hydraulic engineering of the ancient world.',
    highlights: ['UNESCO World Heritage Site', 'Ancient rock art frescoes', 'Lion\'s Gate entrance', 'Water gardens & moats'],
    bestTime: 'December – April',
    distance: '170 km from Colombo',
    image: '/static/images/destinations/sigiriya.jpg',
  },
  {
    slug: 'ella',
    name: 'Ella',
    tagline: "Sri Lanka's Mountain Escape",
    description: "A cool mountain village surrounded by tea estates, dramatic ravines, and jungle-covered peaks. Home to the iconic Nine Arch Bridge and some of the island's finest short hikes.",
    highlights: ['Nine Arch Bridge', 'Little Adam\'s Peak', 'Ella Rock hike', 'Ravana Ella Falls'],
    bestTime: 'January – March, June – September',
    distance: '180 km from Colombo',
    image: '/static/images/destinations/ella.jpg',
  },
  {
    slug: 'yala',
    name: 'Yala National Park',
    tagline: "World's Highest Leopard Density",
    description: "Sri Lanka's most visited national park, home to the world's highest density of leopards. Also harbours elephants, sloth bears, crocodiles, and hundreds of bird species.",
    highlights: ['Sri Lankan leopards', 'Elephant herds', 'Sloth bears & crocodiles', '200+ bird species'],
    bestTime: 'February – July',
    distance: '300 km from Colombo',
    image: '/static/images/destinations/yala.jpg',
  },
  {
    slug: 'galle',
    name: 'Galle',
    tagline: 'Dutch Colonial Fort on the Southern Coast',
    description: "A 16th-century fort on Sri Lanka's southwestern tip, blending Portuguese, Dutch, and British colonial architecture with Indian Ocean views. UNESCO World Heritage Site since 1988.",
    highlights: ['UNESCO-listed Dutch Fort', 'Historic ramparts & bastions', 'Boutique restaurants & galleries', 'Unawatuna Beach nearby'],
    bestTime: 'November – April',
    distance: '120 km from Colombo',
    image: '/static/images/destinations/galle.jpg',
  },
  {
    slug: 'kandy',
    name: 'Kandy',
    tagline: "Sri Lanka's Sacred Cultural Capital",
    description: 'The last royal capital of Sri Lanka, set around a scenic lake in the central highlands. Home to the Temple of the Sacred Tooth Relic and the grand Esala Perahera festival.',
    highlights: ['Temple of the Sacred Tooth Relic', 'Esala Perahera festival', 'Peradeniya Botanical Gardens', 'Udawatta Kele rainforest'],
    bestTime: 'January – April, August – September',
    distance: '115 km from Colombo',
    image: '/static/images/destinations/kandy.jpg',
  },
  {
    slug: 'arugam-bay',
    name: 'Arugam Bay',
    tagline: "Asia's Best Right-Hand Point Break",
    description: "A low-key surf village on Sri Lanka's east coast with world-class waves, laid-back beach culture, and the adjacent Kumana National Park for wildlife safaris.",
    highlights: ['Pottuvil Point surf break', 'Whiskey Point & Peanut Farm', 'Kumana National Park', 'Crocodile Rock snorkelling'],
    bestTime: 'May – October',
    distance: '320 km from Colombo',
    image: '/static/images/destinations/arugam-bay.jpg',
  },
];

export default function DestinationsPage() {
  return (
    <main className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Sri Lanka Destinations</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-white/90">
            Complete travel guides to the island's most iconic places — from ancient rock fortresses
            to world-class surf breaks.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="container mx-auto px-4 py-12 max-w-4xl">
        <p className="text-gray-700 text-lg leading-relaxed mb-4">
          Sri Lanka is an island of extraordinary contrasts. Within a single day you can stand
          before a 1,500-year-old rock fortress, ride a train through misty tea hills, and watch
          leopards hunt on a golden savanna. That diversity is what makes Sri Lanka one of Asia\'s
          most rewarding travel destinations — and what keeps visitors returning year after year.
        </p>
        <p className="text-gray-700 text-lg leading-relaxed mb-4">
          Lanka Travel Bee operates tours from Negombo, just north of Colombo\'s Bandaranaike
          International Airport. Our base location means we can reach every destination on this list
          in a single day\'s drive — and our local drivers know the back roads, the best viewpoints,
          and the right times to arrive to beat the crowds.
        </p>
        <p className="text-gray-700 text-lg leading-relaxed">
          Below you\'ll find six destination guides curated from years of running tours across the
          island. Each guide covers the essential sights, the best time to visit, how to get there,
          and practical tips that guidebooks often miss.
        </p>
      </section>

      {/* Destination Cards */}
      <section className="container mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((dest) => (
            <Link
              key={dest.slug}
              href={`/destinations/${dest.slug}`}
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="h-52 bg-primary/20 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/30 to-primary/60">
                  <span className="text-white text-4xl font-bold opacity-20 select-none">
                    {dest.name[0]}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                  <span className="text-white text-xs font-medium uppercase tracking-wide">
                    Best time: {dest.bestTime}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h2 className="text-xl font-bold text-accent mb-1 group-hover:text-primary transition-colors">
                  {dest.name}
                </h2>
                <p className="text-primary text-sm font-medium mb-3">{dest.tagline}</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{dest.description}</p>
                <ul className="space-y-1 mb-4">
                  {dest.highlights.map((h) => (
                    <li key={h} className="text-sm text-gray-600 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{dest.distance}</span>
                  <span className="text-primary font-medium group-hover:underline">
                    Full guide →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Travel With Us */}
      <section className="bg-white py-14">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-accent mb-4">
            Explore Sri Lanka with a Local Expert
          </h2>
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            Every destination above is part of our tour itineraries. Our drivers are local Sri
            Lankans who know each region personally — the hidden viewpoints, the family-run
            restaurants, and the timing tricks that make each visit exceptional.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/tour-packages"
              className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              View Tour Packages
            </Link>
            <Link
              href="/request-quote"
              className="inline-block border-2 border-primary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary/5 transition-colors"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
