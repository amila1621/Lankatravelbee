import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Yala National Park Guide | Sri Lanka Safari | Lanka Travel Bee',
  description: 'Complete guide to Yala National Park. Leopard safaris, elephant herds, sloth bears, and 200+ bird species. Safari tips and tours from Negombo.',
  alternates: {
    canonical: 'https://lankatravelbee.com/destinations/yala',
  },
  openGraph: {
    title: 'Yala National Park Guide | Sri Lanka\'s Premier Safari Destination',
    description: 'Everything you need to know about visiting Yala — home to the world\'s highest density of leopards and hundreds of elephants.',
    url: 'https://lankatravelbee.com/destinations/yala',
    type: 'article',
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is the best time to visit Yala National Park?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'February to July is the best time to visit Yala. During these dry months, animals concentrate around shrinking water holes making sightings far more reliable. The park closes annually in September for about six weeks (exact dates vary). January is also good. Avoid October and November when heavy rains make tracks muddy and wildlife disperses.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do you book a safari at Yala?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yala safaris require a licensed jeep and tracker which must be arranged through a registered operator at the park entrance or booked in advance. Safari prices typically include park entrance fees (USD 15 per person), jeep hire, and the tracker fee. Early morning (6 AM) and late afternoon (3 PM) slots fill up fast during peak season — book at least a week ahead through your hotel or a reputable tour operator.',
      },
    },
    {
      '@type': 'Question',
      name: 'What animals can you see in Yala?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yala is most famous for Sri Lankan leopards (highest density in the world) and large herds of Sri Lankan elephants. Other commonly spotted mammals include sloth bears, spotted deer, sambar deer, wild boar, water buffalo, and jackals. The park is also a birding paradise with over 200 species including painted storks, black-necked storks, and the grey-headed fish eagle.',
      },
    },
    {
      '@type': 'Question',
      name: 'Which block of Yala is best for leopard sightings?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Block 1 (the main tourist zone) has the highest leopard density and the best sighting rates. Block 2 is adjacent and less crowded. Blocks 3 and 5 are open for special permits and offer wilderness experiences with far fewer vehicles. For first-time visitors, Block 1 is the right choice — sighting rates of one or more leopards per safari run at roughly 70% during peak season.',
      },
    },
    {
      '@type': 'Question',
      name: 'How far is Yala from Colombo and Negombo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yala is approximately 300 km from Colombo (about 5.5–6.5 hours by road) and 310 km from Negombo (6–7 hours). The drive goes through Hambantota or Tissamaharama on the southern coastal highway. Most visitors combine Yala with Mirissa or Tangalle on the south coast to make the long drive worthwhile.',
      },
    },
  ],
};

const destinationSchema = {
  '@context': 'https://schema.org',
  '@type': 'TouristAttraction',
  name: 'Yala National Park',
  description: 'Sri Lanka\'s most visited wildlife park, renowned for the world\'s highest leopard density. Home to elephants, sloth bears, crocodiles, and hundreds of bird species.',
  url: 'https://lankatravelbee.com/destinations/yala',
  touristType: ['Wildlife', 'Safari', 'Nature', 'Photography', 'Birds'],
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '6.3722',
    longitude: '81.5194',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Tissamaharama',
    addressRegion: 'Southern Province',
    addressCountry: 'LK',
  },
};

const faqSchemaStr = JSON.stringify(faqSchema).replace(/<\//g, '<\\/');
const destSchemaStr = JSON.stringify(destinationSchema).replace(/<\//g, '<\\/');

export default function YalaPage() {
  return (
    <main className="bg-gray-50 min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: destSchemaStr }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqSchemaStr }} />

      {/* Hero */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-white py-16">
        <div className="container mx-auto px-4">
          <nav className="text-sm text-white/70 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            {' / '}
            <Link href="/destinations" className="hover:text-white">Destinations</Link>
            {' / '}
            <span className="text-white">Yala National Park</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">Yala National Park</h1>
          <p className="text-xl text-white/90 mb-1">World's Highest Leopard Density</p>
          <p className="text-white/70">Southern Province · 979 km² · 300 km from Colombo</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 max-w-4xl">

        {/* Quick Facts */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Best Time', value: 'Feb – Jul' },
            { label: 'Park Entry', value: 'USD 15' },
            { label: 'Safari Duration', value: '3–4 hours' },
            { label: 'From Negombo', value: '~6.5 hrs' },
          ].map(({ label, value }) => (
            <div key={label} className="text-center">
              <div className="text-primary font-bold text-lg">{value}</div>
              <div className="text-gray-500 text-sm">{label}</div>
            </div>
          ))}
        </div>

        {/* Introduction */}
        <section className="mb-10">
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            Yala National Park occupies the southeastern corner of Sri Lanka where dry scrub jungle,
            coastal lagoons, and rocky outcrops meet the Indian Ocean. It is the island's most famous
            wildlife destination and one of the best places in the world to see a wild leopard. The
            Sri Lankan leopard — a subspecies found nowhere else — reaches its highest known population
            density within Yala\'s Block 1, where decades of protection and the park\'s relatively open
            terrain combine to make sightings remarkably reliable.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            Covering 979 square kilometres in total (with 141 km² open to visitors in Block 1), Yala
            is divided into five blocks of varying accessibility. The landscape is dominated by thorny
            scrub forest, open grassland, small lakes called "tanks" (ancient irrigation reservoirs),
            and brackish lagoons that attract enormous concentrations of water birds. The coastline
            within the park features wild beaches where turtles nest and crocodiles bask.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            Yala is not merely about leopards. It supports one of Sri Lanka\'s largest elephant
            populations, sloth bears that are regularly spotted at dusk near rocky outcrops, saltwater
            crocodiles sunning along lagoon banks, and over 200 species of birds including several
            globally threatened species. A morning in Yala rarely disappoints regardless of whether
            the main target is a big cat.
          </p>
        </section>

        {/* Leopards */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-accent mb-4">Sri Lankan Leopards</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            <em>Panthera pardus kotiya</em> — the Sri Lankan leopard — is a distinct subspecies
            found only on this island. In the absence of lions and tigers (which never colonised Sri
            Lanka), the leopard evolved as the apex predator of the island\'s ecosystems and grew
            notably larger and more confident than its counterparts on mainland Asia. Yala\'s leopards
            have been studied and photographically catalogued for decades; many individuals are
            recognisable by their unique rosette patterns and are known to local trackers by name.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Population estimates for Block 1 suggest roughly one leopard per square kilometre —
            the highest known density globally. In practical terms, this means that during the
            dry season (February–July), a morning safari in Block 1 has approximately a 70–80%
            chance of a leopard sighting. The cats are most often seen at first light and in the
            late afternoon, resting on rocks, stalking near water holes, or dragging prey up into
            trees.
          </p>
          <p className="text-gray-700 leading-relaxed">
            The best strategy is the morning safari, departing at 6:00 AM when the gates open.
            Experienced trackers position jeeps near known leopard territories and water holes.
            Patience is rewarded — a single sighting with a relaxed, unhurried leopard can last
            20–30 minutes, providing extraordinary photographic opportunities.
          </p>
        </section>

        {/* Wildlife */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-accent mb-6">Other Wildlife in Yala</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                name: 'Sri Lankan Elephants',
                desc: 'Large herds of 30–50 elephants are frequently encountered in the grasslands and near water holes, particularly during dry-season mornings. The park harbours several hundred elephants.',
              },
              {
                name: 'Sloth Bears',
                desc: 'Yala has one of Sri Lanka\'s highest sloth bear populations. They are most active in the evening, often seen tearing apart termite mounds or feeding on berries near rocky terrain in the south of Block 1.',
              },
              {
                name: 'Saltwater Crocodiles',
                desc: 'The lagoons around Palatupana and the Kumbukkan Oya river mouth hold large saltwater crocodiles. They are regularly seen basking on sandbanks with little fear of vehicles.',
              },
              {
                name: 'Birds',
                desc: 'Over 200 species including painted stork, black-necked stork, Indian roller, blue-tailed bee-eater, grey-headed fish eagle, and the rare black-bellied tern. The lagoons are a birder\'s highlight.',
              },
            ].map(({ name, desc }) => (
              <div key={name} className="bg-white rounded-lg p-5 shadow-sm">
                <h3 className="font-semibold text-accent mb-2">{name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Safari Tips */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-accent mb-4">Safari Planning Tips</h2>
          <ul className="space-y-3">
            {[
              'Book your jeep and tracker through a licensed operator — unlicensed guides operate near the gate but lack the local knowledge of experienced trackers.',
              'Morning safaris (6:00–10:00 AM) outperform afternoon sessions for leopard sightings. Animals are active in cool air and lighting is better for photography.',
              'Wear muted colours (khaki, olive, grey) — bright colours disturb wildlife. Avoid white and fluorescent shades.',
              'Bring a telephoto lens of at least 300mm for wildlife photography. Your tracker will manoeuvre the jeep for the best angle.',
              'The park closes in September each year for maintenance (exact dates announced by the Wildlife Department). Check before booking.',
              'Stay in Tissamaharama the night before for a 5:30 AM start — attempting to drive from Colombo the morning of the safari means arriving too late.',
              'Block 1 can become congested during peak season (December–March) with 30+ jeeps at popular sightings. Consider a Block 2 permit if you prefer a quieter experience.',
            ].map((tip) => (
              <li key={tip} className="flex gap-3 text-gray-700">
                <span className="text-primary font-bold flex-shrink-0">→</span>
                {tip}
              </li>
            ))}
          </ul>
        </section>

        {/* Combine with */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-accent mb-4">Combine Yala With</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                name: 'Mirissa & Whale Watching',
                desc: 'The blue whale watching season runs November–April off the coast of Mirissa, 90 km west of Yala along the coastal highway. Combine with a Yala safari on adjacent days.',
              },
              {
                name: 'Tangalle & Rekawa Beach',
                desc: 'Sri Lanka\'s most unspoiled southern beaches, 80 km west of Yala. Rekawa Beach is a turtle nesting site — night-time viewing tours available May–October.',
              },
              {
                name: 'Udawalawe National Park',
                desc: '120 km northwest of Yala. Home to some of Sri Lanka\'s largest elephant herds in more open terrain than Yala. The Elephant Transit Home here rehabilitates orphaned calves.',
              },
              {
                name: 'Bundala National Park',
                desc: '30 km west of Yala. A Ramsar wetland and important flamingo habitat. Excellent for birds; less crowded than Yala and accessible on the same trip.',
              },
            ].map(({ name, desc }) => (
              <div key={name} className="bg-white rounded-lg p-5 shadow-sm">
                <h3 className="font-semibold text-accent mb-2">{name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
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

        {/* CTA */}
        <section className="bg-primary/10 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-accent mb-3">Safari to Yala with Lanka Travel Bee</h2>
          <p className="text-gray-600 mb-6 max-w-lg mx-auto">
            Yala features in our Southern Explorer, Classic Sri Lanka, and 10-Day Grand Tour packages.
            We handle jeep bookings, park permits, and accommodation in Tissamaharama.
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
