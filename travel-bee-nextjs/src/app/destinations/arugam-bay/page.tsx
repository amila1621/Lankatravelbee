import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Arugam Bay Travel Guide | Sri Lanka Surf | Lanka Travel Bee',
  description: 'Complete guide to Arugam Bay. Pottuvil Point surf, Kumana safari, Whiskey Point, and east coast beaches. Best time to visit and tours from Negombo.',
  alternates: {
    canonical: 'https://lankatravelbee.com/destinations/arugam-bay',
  },
  openGraph: {
    title: 'Arugam Bay Travel Guide | Asia\'s Best Surf Point Break',
    description: 'Everything you need to know about Arugam Bay — Sri Lanka\'s world-famous surf village on the east coast.',
    url: 'https://lankatravelbee.com/destinations/arugam-bay',
    type: 'article',
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'When is surf season at Arugam Bay?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The surf season at Arugam Bay runs from May to October, when the southwest monsoon generates consistent swells along the east coast. Peak months are June, July, and August when Pottuvil Point produces its most reliable right-hand barrels. The bay is flat and calm from November to April — ideal for swimming and snorkelling but not surfing.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is Arugam Bay good for beginner surfers?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes — Arugam Bay has options for all levels. The Main Point (Pottuvil Point) is best for intermediate to advanced surfers. Baby Point (Peanut Farm) and Whiskey Point offer mellower waves suitable for beginners. Several surf schools operate on the beach offering lessons, board rental, and coaching. June and early July before swell peaks is the best time for first-timers.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do you get to Arugam Bay from Colombo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Arugam Bay is approximately 320 km from Colombo and 330 km from Negombo — about 7–8 hours by road. The A4 highway via Ratnapura and Wellawaya is the most scenic route. A direct overnight bus from Colombo (Pettah bus terminal) reaches Arugam Bay in roughly 8 hours. Domestic flights operate occasionally to Ampara Airport (30 km away) but schedules are irregular.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is Kumana National Park near Arugam Bay?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Kumana National Park (formerly Yala East) is located 35 km north of Arugam Bay and is one of Sri Lanka\'s most important bird sanctuaries. The park\'s mangrove lagoons and wetlands host enormous colonies of water birds including painted storks, herons, ibis, and spoonbills during nesting season (May–July). Elephant, leopard, and crocodile are also present. Safaris depart from Pottuvil village.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is Arugam Bay safe for tourists?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Arugam Bay is very safe for tourists. The area was not significantly affected by the 2004 tsunami and has been peaceful since the end of the civil conflict in 2009. The east coast Muslim community is welcoming to visitors. Take standard precautions with valuables on the beach during surf sessions. Respect local dress codes when visiting villages and mosques outside the immediate beach area.',
      },
    },
  ],
};

const destinationSchema = {
  '@context': 'https://schema.org',
  '@type': 'TouristAttraction',
  name: 'Arugam Bay',
  description: 'A world-renowned surf destination on Sri Lanka\'s east coast, famous for Pottuvil Point right-hand break. Also a gateway to Kumana National Park wildlife safaris.',
  url: 'https://lankatravelbee.com/destinations/arugam-bay',
  touristType: ['Surfing', 'Beach', 'Wildlife', 'Adventure', 'Backpacker'],
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '6.8401',
    longitude: '81.8362',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Arugam Bay',
    addressRegion: 'Eastern Province',
    addressCountry: 'LK',
  },
};

const faqSchemaStr = JSON.stringify(faqSchema).replace(/<\//g, '<\\/');
const destSchemaStr = JSON.stringify(destinationSchema).replace(/<\//g, '<\\/');

export default function ArugamBayPage() {
  return (
    <main className="bg-gray-50 min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: destSchemaStr }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqSchemaStr }} />

      <section className="bg-gradient-to-r from-primary to-primary/80 text-white py-16">
        <div className="container mx-auto px-4">
          <nav className="text-sm text-white/70 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>{' / '}
            <Link href="/destinations" className="hover:text-white">Destinations</Link>{' / '}
            <span className="text-white">Arugam Bay</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">Arugam Bay</h1>
          <p className="text-xl text-white/90 mb-1">Asia's Best Right-Hand Point Break</p>
          <p className="text-white/70">Eastern Province · East Coast · 320 km from Colombo</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 max-w-4xl">

        <div className="bg-white rounded-xl shadow-sm p-6 mb-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Surf Season', value: 'May – Oct' },
            { label: 'Wave Type', value: 'Right-hand point' },
            { label: 'From Colombo', value: '320 km / 7–8 hrs' },
            { label: 'Best Month', value: 'June – August' },
          ].map(({ label, value }) => (
            <div key={label} className="text-center">
              <div className="text-primary font-bold text-lg">{value}</div>
              <div className="text-gray-500 text-sm">{label}</div>
            </div>
          ))}
        </div>

        <section className="mb-10">
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            Arugam Bay is a small fishing village on Sri Lanka's southeastern coast that has become
            one of the world\'s most celebrated surf destinations. The main break — Pottuvil Point,
            at the northern end of the bay — produces a long, walling right-hand wave that peels
            for up to 300 metres along a sand-bottom point on good days. International surfing
            publications consistently list it among the top point breaks in Asia, and during peak
            season it attracts professional surfers from across the globe alongside a loyal community
            of returning intermediate surfers.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            Beyond surfing, Arugam Bay has developed a genuinely appealing destination character:
            an easy-going beach village with good food, affordable accommodation, and a mixed
            community of Sri Lankan Muslims and Tamil residents, fishermen, and international
            travellers. The surrounding area includes some of Sri Lanka\'s most important wildlife
            reserves, archaeological sites from the pre-Christian era, and a coastline that remains
            largely undeveloped compared to the heavily touristed south and west coasts.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            The bay faces southeast, which means it receives swell from the southwest monsoon
            (May–October) while the rest of the island\'s beach resorts are being battered by
            the same weather system. This counter-seasonal positioning makes Arugam Bay the
            go-to destination when the west and south coasts are rainy and rough.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-accent mb-4">Pottuvil Point — The Main Break</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Pottuvil Point works best at medium to high tide with a southeast swell from 1 to 3
            metres. The wave breaks over a sand-bottom point and peels to the right along the
            headland, offering long rides with multiple sections — an opening wall, a mid-section
            that can hollow out, and a final reform section closer to the beach. On solid swells,
            experienced surfers can ride 200–300 metres from take-off to close-out.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            The point is accessible via a 4 km tuk-tuk ride from the village or a 40-minute walk
            along the beach. A small entry fee (around LKR 200) is collected at the access path.
            The surrounding land is a protected archaeological reserve — the Pottuvil Lagoon behind
            the headland is a crocodile habitat, and the jungle behind the point holds peacocks,
            monitor lizards, and occasional elephants.
          </p>
          <p className="text-gray-700 leading-relaxed">
            During peak season (July–August) the break can get crowded. Surf etiquette is enforced
            informally — locals and regulars hold priority at take-off. Early morning (6:00–8:00 AM)
            before the sea breeze picks up offers the best conditions and lightest crowds.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-accent mb-6">Other Surf Spots Near Arugam Bay</h2>
          <div className="space-y-4">
            {[
              {
                name: 'Whiskey Point (5 km north)',
                desc: 'A mellower right-hand point break north of the main bay. Smaller and more consistent than Pottuvil Point, ideal for intermediate surfers and those who find the main break too powerful. Also a good spot for stand-up paddleboarding.',
              },
              {
                name: 'Peanut Farm / Baby Point (2 km north)',
                desc: 'A beginner-friendly beach break in front of a lagoon. Gentle, crumbling waves on small swells make it the preferred learning spot. Surf schools are based here. Very photogenic at sunrise.',
              },
              {
                name: 'Elephant Rock (8 km south)',
                desc: 'A powerful reef break for experienced surfers only, accessible at certain tides. Named for the large rock formation at the headland. Rarely crowded due to the difficulty of access.',
              },
              {
                name: 'Okanda (25 km south)',
                desc: 'A remote right-hand point near the Kumana National Park boundary. Requires a 4WD to access and the break is best on large swells. The beach is wild and pristine — often empty.',
              },
            ].map(({ name, desc }) => (
              <div key={name} className="bg-white rounded-lg p-5 shadow-sm">
                <h3 className="font-semibold text-accent mb-2">{name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-accent mb-4">Beyond Surfing: Wildlife and Culture</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Arugam Bay's surroundings offer some of Sri Lanka\'s least-visited and most rewarding
            wildlife and cultural experiences. The Pottuvil Lagoon, immediately behind the main
            point, is a breeding ground for saltwater crocodiles and a productive birdwatching
            area — morning canoe tours through the mangroves are available from the village.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Kumana National Park, 35 km north, is the eastern counterpart to Yala. Its vast
            mangrove lagoons and brackish lakes host extraordinary concentrations of water birds
            during the nesting season from May to July — painted storks, night herons, open-bill
            storks, and spoonbills nest in the thousands. Leopards, elephants, and bears also roam
            the park. Because it is far less visited than Yala, jeep safaris here feel genuinely
            wild with no vehicle convoys.
          </p>
          <p className="text-gray-700 leading-relaxed">
            The ancient Muhudu Maha Viharaya temple (2 km south of the village) dates to the 2nd
            century BC and marks the spot where a Sinhalese princess is said to have landed after
            sailing from India. The site includes a small dagoba, ancient stone sculptures, and a
            setting right on the beach — one of the most unusual archaeological sites in the country.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-accent mb-4">Getting to Arugam Bay</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Arugam Bay is the most remote destination on this list — 320 km from Colombo and
            330 km from Negombo. The drive takes 7–8 hours by private car via the A4 through
            Ratnapura and Wellawaya, passing through the hill country and the dry zone before
            descending to the east coast. The journey itself is scenic and varied. Allow a full
            day for the drive and build in a lunch stop in Wellawaya or Monaragala.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            An overnight bus from Colombo\'s Pettah bus terminal runs to Ampara (the regional hub)
            and connects to Arugam Bay — useful if you want to avoid a long car journey. The total
            trip is about 8 hours.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Most visitors combine Arugam Bay with Ella (3 hours northwest) or Yala (3 hours
            southwest via Tissamaharama) to justify the distance from the west coast. A sensible
            east-coast circuit covers Arugam Bay, Kumana safari, Batticaloa (140 km north), and
            then looping back through Polonnaruwa to the Cultural Triangle.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-accent mb-6">Frequently Asked Questions</h2>
          <div className="space-y-5">
            {faqSchema.mainEntity.map((item) => (
              <div key={item.name} className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="font-semibold text-accent mb-2">{item.name}</h3>
                <p className="text-gray-600 leading-relaxed">{item.acceptedAnswer.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-primary/10 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-accent mb-3">Reach Arugam Bay with Lanka Travel Bee</h2>
          <p className="text-gray-600 mb-6 max-w-lg mx-auto">
            We arrange private car transfers from Colombo or Negombo to Arugam Bay with stops
            at Ella, Yala, or any point along the route. Custom east-coast itineraries available.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/tour-packages" className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors">
              See Tour Packages
            </Link>
            <Link href="/request-quote" className="inline-block border-2 border-primary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary/5 transition-colors">
              Get a Free Quote
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
