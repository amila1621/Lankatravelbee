import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Kandy Travel Guide | Temple of the Tooth | Lanka Travel Bee',
  description: 'Complete guide to Kandy. Temple of the Sacred Tooth Relic, Peradeniya Gardens, Esala Perahera, and Kandy Lake. Cultural tours from Negombo.',
  alternates: {
    canonical: 'https://lankatravelbee.com/destinations/kandy',
  },
  openGraph: {
    title: "Kandy Travel Guide | Sri Lanka's Sacred Cultural Capital",
    description: 'Everything you need to know about visiting Kandy — Sri Lanka\'s last royal capital and home of the Sacred Tooth Relic.',
    url: 'https://lankatravelbee.com/destinations/kandy',
    type: 'article',
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is the Temple of the Tooth Relic in Kandy?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The Temple of the Sacred Tooth Relic (Sri Dalada Maligawa) houses what is believed to be a tooth of the Buddha, brought to Sri Lanka from India in the 4th century AD. It is the most sacred Buddhist site in Sri Lanka and one of the most revered in the world. The golden-roofed temple complex sits beside Kandy Lake and is open daily. Entrance fee is LKR 1,500 for foreign visitors. Modest dress (covered shoulders and knees) is required.',
      },
    },
    {
      '@type': 'Question',
      name: 'When is the Esala Perahera festival in Kandy?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The Esala Perahera is held annually in July or August (dates follow the lunar calendar). The festival runs for 10 nights with nightly processions of decorated elephants, Kandyan dancers, drummers, fire performers, and flag bearers through the streets of Kandy. The final Randoli Perahera night is the grandest. Accommodation books up months in advance — plan well ahead if visiting during this period.',
      },
    },
    {
      '@type': 'Question',
      name: 'How far is Kandy from Colombo and Negombo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Kandy is 115 km from Colombo (approximately 2.5–3 hours by road via the E01 expressway and A1 highway) and 130 km from Negombo (about 3 hours). The train from Colombo Fort to Kandy takes 2.5–3 hours and passes through pleasant hill scenery — a good option for a relaxed journey.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the Peradeniya Royal Botanical Gardens?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The Peradeniya Royal Botanical Gardens, 5 km west of Kandy, cover 147 acres along a loop of the Mahaweli River. Established in 1821 by the British, they contain over 4,000 plant species including a famous avenue of royal palms, a bamboo collection, orchid house, and the great Java fig tree — a single tree covering 2,500 square metres. Entrance is USD 15 for foreign visitors. Allow 2–3 hours.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is Kandy worth visiting for one day?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes — one full day covers the essentials: the Temple of the Tooth (morning, before crowds), a walk around Kandy Lake, a visit to Peradeniya Botanical Gardens, and a Kandyan cultural dance performance in the evening. Two nights is ideal if you want to include Udawatta Kele forest, the Tea Museum at Hantane, or a Kandy cooking class.',
      },
    },
  ],
};

const destinationSchema = {
  '@context': 'https://schema.org',
  '@type': 'TouristAttraction',
  name: 'Kandy',
  description: 'Sri Lanka\'s cultural capital and last royal kingdom, home to the Temple of the Sacred Tooth Relic, Peradeniya Botanical Gardens, and the annual Esala Perahera elephant procession.',
  url: 'https://lankatravelbee.com/destinations/kandy',
  touristType: ['Culture', 'History', 'Religion', 'Nature', 'Festival'],
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '7.2906',
    longitude: '80.6337',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Kandy',
    addressRegion: 'Central Province',
    addressCountry: 'LK',
  },
};

const faqSchemaStr = JSON.stringify(faqSchema).replace(/<\//g, '<\\/');
const destSchemaStr = JSON.stringify(destinationSchema).replace(/<\//g, '<\\/');

export default function KandyPage() {
  return (
    <main className="bg-gray-50 min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: destSchemaStr }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqSchemaStr }} />

      <section className="bg-gradient-to-r from-primary to-primary/80 text-white py-16">
        <div className="container mx-auto px-4">
          <nav className="text-sm text-white/70 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>{' / '}
            <Link href="/destinations" className="hover:text-white">Destinations</Link>{' / '}
            <span className="text-white">Kandy</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">Kandy</h1>
          <p className="text-xl text-white/90 mb-1">Sri Lanka's Sacred Cultural Capital</p>
          <p className="text-white/70">Central Province · 474 m elevation · 115 km from Colombo</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 max-w-4xl">

        <div className="bg-white rounded-xl shadow-sm p-6 mb-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Best Time', value: 'Jan–Apr, Aug–Sep' },
            { label: 'Temple Entry', value: 'LKR 1,500' },
            { label: 'From Colombo', value: '115 km / 3 hrs' },
            { label: 'Perahera', value: 'Jul / Aug' },
          ].map(({ label, value }) => (
            <div key={label} className="text-center">
              <div className="text-primary font-bold text-lg">{value}</div>
              <div className="text-gray-500 text-sm">{label}</div>
            </div>
          ))}
        </div>

        <section className="mb-10">
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            Kandy is the cultural and spiritual heartland of Sri Lanka — the last capital of the
            ancient kings, an UNESCO World Heritage Site, and home to what may be the most sacred
            Buddhist relic in the world. Set in a bowl of wooded hills at 474 metres elevation, the
            city wraps around an artificial lake that the last Kandyan king, Sri Wickrama Rajasinha,
            ordered built in 1807 as a royal pleasure garden. The lake, the golden-roofed temple
            beside it, and the surrounding green hills give Kandy an atmosphere of composed
            grandeur unlike any other Sri Lankan city.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            The Kandyan kingdom resisted European colonisation for over 300 years — the Portuguese
            and the Dutch both failed to capture it. It was only in 1815, under the British, that
            the kingdom fell, through a combination of military pressure and a treaty with Kandyan
            chieftains who had grown weary of their own king's cruelties. The British signed the
            Kandyan Convention in the temple complex itself, promising to protect the Buddhist
            religion and its institutions — a promise whose interpretation continues to define
            Sri Lankan politics to this day.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            For visitors, Kandy offers the most concentrated encounter with traditional Sinhalese
            culture anywhere on the island: classical Kandyan dance performances, the sacred tooth
            relic ceremony, the botanical gardens, hill walks, and authentic cuisine that differs
            markedly from the coastal cooking most tourists encounter.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-accent mb-4">Temple of the Sacred Tooth Relic</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            The Dalada Maligawa — Temple of the Tooth — is Kandy\'s defining landmark and Sri Lanka\'s
            most sacred Buddhist site. The tooth relic it houses, believed to have been recovered
            from the funeral pyre of the Buddha in 483 BC and brought to Sri Lanka in the hair of
            a princess, has been the source of political legitimacy for Sinhalese kings for over
            1,600 years. Whoever holds the relic holds the right to rule — and this belief has
            made the temple the target of raids, wars, and colonial attempts at appropriation
            throughout Sri Lankan history.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            The current temple complex was built primarily in the 17th and 18th centuries, with the
            distinctive octagonal Paththirippuwa (eight-sided tower) added in the early 19th century.
            The golden-roofed relic chamber is housed in the inner sanctum — a nested series of
            seven golden caskets, one inside another. The innermost casket is only opened on special
            ceremonial occasions; at other times, the outer golden karaduwa is displayed at the
            daily pujas (offerings) at 6:30 AM, 9:30 AM, and 6:30 PM. Visiting during a puja,
            with drumming, white-robed devotees, and the scent of temple flowers, is an extraordinary
            experience.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Arrive before 8:00 AM on weekdays to avoid the largest queues. Dress modestly —
            remove shoes before entering, cover shoulders and knees. Photography is permitted in
            most areas of the temple grounds but restricted inside the inner sanctum.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-accent mb-6">Top Attractions in Kandy</h2>
          <div className="space-y-5">
            {[
              {
                name: 'Kandy Lake (Kiri Muhuda)',
                desc: 'The artificial lake at the city\'s heart, built in 1807 by the last Kandyan king. A shaded 3 km walk around the lake offers views of the temple, the hill forest, and the cloud moods that roll through the valley. The small island in the centre was the king\'s private bath house.',
              },
              {
                name: 'Peradeniya Royal Botanical Gardens',
                desc: '147 acres of extraordinary botanical collection 5 km west of Kandy, established 1821. The avenue of royal palms, the giant Java fig tree, the bamboo collection, and the orchid house are the highlights. Allow 2–3 hours. USD 15 entrance fee.',
              },
              {
                name: 'Udawatta Kele Sanctuary',
                desc: 'A 104-acre rainforest reserve directly above the temple complex — the former pleasure garden and sacred forest of Kandyan royalty. Short walking trails through dense forest with endemic birds, giant squirrels, and monkeys. Free entry from the gate near the temple.',
              },
              {
                name: 'Kandyan Cultural Dance Performance',
                desc: 'Nightly shows (typically 5:30 PM) at several cultural centres near the lake feature all seven forms of traditional Kandyan dance alongside fire walking. The 90-minute performance provides the best accessible introduction to classical Sinhalese performing arts.',
              },
              {
                name: 'Kandy City Market & Food Hall',
                desc: 'The covered market behind the bus station is the best place to encounter local produce — jackfruit, rambutan, wood apple, Kandyan spices — and the upstairs food hall serves authentic rice and curry that bears no resemblance to tourist versions.',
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
          <h2 className="text-2xl font-bold text-accent mb-4">The Esala Perahera Festival</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            The Esala Perahera is one of Asia's grandest and oldest festivals — a 10-night procession
            of decorated elephants, Kandyan dancers, musicians, and traditional standard-bearers that
            winds through the streets of Kandy each July or August (dates follow the Sinhalese lunar
            calendar). It is held in honour of the Sacred Tooth Relic, which is ceremonially paraded
            through the city on the back of the Maligawa Tusker — Kandy\'s chief ceremonial elephant —
            on the final nights.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            The procession grows in scale each night, reaching its peak with the grand Randoli
            Perahera on the final night — typically featuring over 100 elephants, hundreds of dancers,
            torch-bearers, and thousands of spectators lining the route. The atmosphere combines
            deep religious devotion with spectacular performance art in a way that is unique in the
            world.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Hotels in Kandy book up 6–12 months ahead for Perahera week. If you plan to attend,
            Lanka Travel Bee can arrange Perahera package tours with reserved grandstand seating
            and accommodation — contact us early in the year.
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
          <h2 className="text-2xl font-bold text-accent mb-3">Explore Kandy with Lanka Travel Bee</h2>
          <p className="text-gray-600 mb-6 max-w-lg mx-auto">
            Kandy is a highlight of our Cultural Triangle, Classic Sri Lanka, and Hill Country
            tours. We arrange temple visits at the right times, cultural show tickets, and
            Perahera packages.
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
