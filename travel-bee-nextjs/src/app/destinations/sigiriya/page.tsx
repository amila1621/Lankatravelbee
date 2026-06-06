import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Sigiriya Travel Guide | Sri Lanka\'s Rock Fortress | Lanka Travel Bee',
  description: 'Complete guide to Sigiriya. UNESCO rock fortress, ancient frescoes, Lion Gate, and water gardens. Best time to visit and tours from Negombo.',
  alternates: {
    canonical: 'https://lankatravelbee.com/destinations/sigiriya',
  },
  openGraph: {
    title: 'Sigiriya Travel Guide | Sri Lanka\'s Ancient Rock Fortress',
    description: 'Everything you need to know about visiting Sigiriya — the ancient rock fortress rising 200 metres above Sri Lanka\'s cultural triangle.',
    url: 'https://lankatravelbee.com/destinations/sigiriya',
    type: 'article',
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How long does it take to climb Sigiriya?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The climb from the base to the summit takes most visitors 45–90 minutes one way, depending on fitness level and how long you spend at each viewing platform. Allow 3–4 hours total for the full experience including the water gardens.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the entrance fee for Sigiriya?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'As of 2025, foreign adult admission is USD 30 per person. The fee covers entry to the entire complex including the water gardens, Mirror Wall, and summit. Children under 6 enter free.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the best time of day to visit Sigiriya?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Arrive when gates open at 7:00 AM. The light is softer for photography, temperatures are cooler for the climb, and you\'ll beat the large tour groups that arrive from 9 AM onwards. By 11 AM the summit can be crowded and the midday heat is intense.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you combine Sigiriya with Pidurangala Rock on the same day?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Pidurangala Rock (USD 5 entrance) is a 20-minute drive from Sigiriya and offers the best photographic view of the fortress from above. Many visitors climb Sigiriya first (morning), visit Pidurangala in the afternoon, then explore nearby Dambulla Cave Temple the following morning.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is Sigiriya suitable for children and older travellers?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The lower water gardens and gardens are flat and suitable for all ages. The upper sections involve steep metal staircases with open sides. Children and visitors with vertigo or mobility issues may find the upper climb difficult. Most visitors in reasonable health complete the summit.',
      },
    },
  ],
};

const destinationSchema = {
  '@context': 'https://schema.org',
  '@type': 'TouristAttraction',
  name: 'Sigiriya',
  description: 'A 5th-century rock fortress and UNESCO World Heritage Site in central Sri Lanka, featuring ancient frescoes, a Lion Gate entrance, and the remains of King Kassapa\'s royal palace.',
  url: 'https://lankatravelbee.com/destinations/sigiriya',
  touristType: ['History', 'Archaeology', 'Adventure', 'Photography'],
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '7.9572',
    longitude: '80.7603',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Sigiriya',
    addressRegion: 'Central Province',
    addressCountry: 'LK',
  },
};

const faqSchemaStr = JSON.stringify(faqSchema).replace(/<\//g, '<\\/');
const destSchemaStr = JSON.stringify(destinationSchema).replace(/<\//g, '<\\/');

export default function SigiriyaPage() {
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
            <span className="text-white">Sigiriya</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">Sigiriya</h1>
          <p className="text-xl text-white/90 mb-1">Sri Lanka's Ancient Rock Fortress</p>
          <p className="text-white/70">UNESCO World Heritage Site · Central Province · 170 km from Colombo</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 max-w-4xl">

        {/* Quick Facts */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Best Time', value: 'Dec – Apr' },
            { label: 'Entrance Fee', value: 'USD 30' },
            { label: 'Height', value: '200 metres' },
            { label: 'From Negombo', value: '~3.5 hrs' },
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
            Rising nearly 200 metres above the flat plains of Sri Lanka's Cultural Triangle, Sigiriya
            is one of the most dramatic archaeological sites in all of Asia. The ancient Sinhalese
            called it Sihagiri — "Lion Rock" — and approaching the fortress for the first time, the
            name makes perfect sense. The rock erupts from the surrounding jungle like a natural
            skyscraper, its vertical walls stained with centuries of weathering.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            At the summit sits the remains of a royal palace built in the 5th century AD by King
            Kassapa I, who chose this impregnable perch after seizing the throne from his father.
            For nearly two decades, Sigiriya was the political and cultural capital of Sri Lanka —
            a fortress city of gardens, pools, frescoes, and palatial halls suspended in the sky.
            When Kassapa died in 495 AD, the site was converted to a Buddhist monastery and
            remained one until the 14th century.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            Designated a UNESCO World Heritage Site in 1982, Sigiriya is today ranked among the
            finest examples of ancient urban planning and hydraulic engineering in the world. For
            visitors, it offers a climb unlike any other — through tiered pleasure gardens, past
            5th-century frescoes of celestial maidens, and up a staircase carved between the jaws
            of a giant lion to a summit with views across the jungle canopy to distant mountains.
          </p>
        </section>

        {/* History */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-accent mb-4">History of Sigiriya</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            The story of Sigiriya begins with one of ancient Sri Lanka\'s most dramatic acts of
            patricide. In 477 AD, Prince Kassapa murdered his father, King Dhatusena, the builder
            of many of Sri Lanka\'s great irrigation reservoirs, by walling him up alive. Fearing
            retribution from his half-brother Moggallana — the legitimate heir who had fled to India
            — Kassapa chose to relocate the capital from Anuradhapura and fortify himself atop the
            near-impregnable Lion Rock.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Over the next 18 years, Kassapa transformed the rock into a fortress city of extraordinary
            ambition. A vast moat and rampart system surrounded the base. Geometric pleasure gardens
            with sophisticated fountains and symmetrical pools extended for 1.6 kilometres in every
            direction — making them among the world\'s oldest surviving planned gardens. On the rock\'s
            western face, artists painted over 500 figures of celestial maidens in vivid natural
            pigments, of which 21 frescoes survive today, protected in a sheltered pocket of the
            cliff face at 100 metres above the ground.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            The gateway to the summit took the form of a giant lion. Visitors would have ascended
            through the lion\'s mouth — the paws and claws of this gateway remain today, though the
            upper body has been lost to time. Moggallana returned from India in 495 AD with a Tamil
            army. Kassapa rode out to meet him in battle and, when his elephant turned away from
            marshy ground and his troops mistook this as a retreat, his army dissolved. Kassapa took
            his own life, and Moggallana returned the capital to Anuradhapura.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Sigiriya then served as a Buddhist monastery for centuries. Medieval Sinhalese poetry
            was inscribed on the Mirror Wall — a polished plaster surface beside the fresco gallery
            — by pilgrims and visitors, creating one of Sri Lanka\'s most extraordinary early literary
            archives. British colonial archaeologist H.C.P. Bell conducted the first systematic
            excavations in 1894–95, and the site has been under continuous scholarly study since.
          </p>
        </section>

        {/* Attractions */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-accent mb-6">Top Things to See at Sigiriya</h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">The Water Gardens</h3>
              <p className="text-gray-700 leading-relaxed">
                The first part of the complex you\'ll enter is the water garden — and it\'s immediately
                arresting. A series of symmetrical rectangular pools flanked by geometrically cut
                paths stretch towards the rock. The central water feature has subterranean pipes that
                still produce natural fountains during the rainy season without any modern engineering.
                The hydraulic system that powered Sigiriya\'s gardens — drawing water from a reservoir
                over two kilometres away and distributing it through underground ceramic pipes — is
                considered one of antiquity\'s great engineering achievements.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">The Mirror Wall</h3>
              <p className="text-gray-700 leading-relaxed">
                Halfway up the rock, before the fresco gallery, runs the Mirror Wall — a polished
                plaster and lime surface that was kept so highly polished that the king could see his
                reflection as he walked past. The wall is now covered in inscriptions dating from the
                6th to 14th centuries, written by pilgrims, monks, and visitors who climbed Sigiriya
                over the centuries. Subjects range from love poetry to religious devotion to social
                commentary. The inscriptions are considered among the earliest examples of Sinhala
                prose writing.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">The Sigiriya Frescoes</h3>
              <p className="text-gray-700 leading-relaxed">
                At roughly the 100-metre level, a sheltered overhang in the cliff face protects 21
                surviving frescoes of apsaras — divine celestial maidens — painted in natural pigments
                of ochre, red, yellow, and green. The figures are rendered from the waist up, some
                scattering flowers, others holding offerings. Their exact identity is debated — some
                scholars believe they represent Kassapa\'s wives and concubines; others argue they
                depict lightning princesses or cloud maidens described in Buddhist cosmology. The
                paintings display a sophistication and naturalistic style that would not reappear in
                South Asian art for centuries.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">The Lion\'s Paws</h3>
              <p className="text-gray-700 leading-relaxed">
                At the base of the final staircase to the summit, two enormous carved lion\'s paws
                guard the gateway. In Kassapa\'s time, visitors approached through the lion\'s open
                mouth, symbolically being "swallowed" by the ruler\'s power before reaching his palace.
                The paws are each about three metres long and carved directly from the granite outcrop.
                The staircase between them is now of metal construction but follows the original route.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">The Summit Palace</h3>
              <p className="text-gray-700 leading-relaxed">
                The summit plateau covers about 1.6 hectares and holds the excavated remains of the
                royal palace, including a large pool carved into the rock. The views from the top
                are spectacular in every direction — across the flat plains of the Cultural Triangle,
                to the forest of Minneriya to the east, and to the distant profile of Pidurangala Rock
                to the north. Early morning, when mist fills the valleys, is particularly atmospheric.
              </p>
            </div>
          </div>
        </section>

        {/* Best Time to Visit */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-accent mb-4">Best Time to Visit Sigiriya</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            The dry season from December to April is the most popular and comfortable time to climb
            Sigiriya. Skies are clear, heat is manageable in the early morning, and the gardens and
            summit offer unobstructed views. January and February are ideal — warm but not oppressively
            hot, with very little rainfall.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            The inter-monsoon months of May and October can bring sudden afternoon storms, which
            can make the upper staircases slippery and dangerous. The northeast monsoon (October to
            January) brings some rain to the area but rarely all-day rain — morning visits are
            generally fine. The southwest monsoon (May to September) affects Sri Lanka\'s west and
            south coasts more severely; the Central Province typically stays drier.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Whatever the season, arrive at 7:00 AM when the gates open. The climb is far more
            comfortable in cooler morning air, and you\'ll complete the summit before the main
            crowds from Colombo day-trips arrive around 9–10 AM.
          </p>
        </section>

        {/* Getting There */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-accent mb-4">Getting to Sigiriya</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Sigiriya lies approximately 170 km northeast of Colombo and 190 km from Negombo (where
            Lanka Travel Bee is based). By private car or minivan, the drive takes 3.5–4.5 hours
            depending on traffic through Kurunegala and Dambulla. The A9 highway through Dambulla is
            well-maintained; the final stretch to Sigiriya village is on a two-lane rural road.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Public buses from Colombo Fort (Central Bus Terminal) serve Sigiriya but require at least
            one change at Dambulla and take 5–6 hours. For a day trip, a private car with driver is
            by far the most practical option — it gives you the flexibility to arrive at opening time
            and include Pidurangala Rock or Dambulla Cave Temple in the same day.
          </p>
          <p className="text-gray-700 leading-relaxed">
            The nearest town with hotels is Sigiriya village (immediately beside the fortress) and
            Inamaluwa, 5 km away. Most visitors on a Cultural Triangle circuit stay in the town of
            Habarana (14 km), which is centrally located between Sigiriya, Polonnaruwa, and Minneriya.
          </p>
        </section>

        {/* Nearby Attractions */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-accent mb-4">Combine Sigiriya With</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                name: 'Pidurangala Rock',
                desc: 'The best viewpoint of Sigiriya itself. A 45-minute climb to a reclining Buddha and panoramic views over the fortress. USD 5 entrance. 20-minute drive from Sigiriya.',
              },
              {
                name: 'Dambulla Cave Temple',
                desc: 'Five cave shrines with 153 Buddha statues and 2,100 sq metres of cave paintings. UNESCO Heritage Site 17 km from Sigiriya. Allow 1.5 hours.',
              },
              {
                name: 'Minneriya National Park',
                desc: 'Famous for the annual elephant gathering — hundreds of elephants congregate around the Minneriya tank from July to October. 30-minute drive from Sigiriya.',
              },
              {
                name: 'Polonnaruwa',
                desc: 'The medieval royal capital with spectacular ruins of palaces, dagobas, and the Gal Vihara rock temple. 60 km east of Sigiriya. Excellent for a second day.',
              },
            ].map(({ name, desc }) => (
              <div key={name} className="bg-white rounded-lg p-5 shadow-sm">
                <h3 className="font-semibold text-accent mb-2">{name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tips */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-accent mb-4">Practical Tips for Visiting</h2>
          <ul className="space-y-3">
            {[
              'Wear closed shoes with grip — parts of the climb are steep and the metal stairs can be slippery when wet.',
              'Bring at least 1.5 litres of water per person. There are vendors at the base but not on the upper sections.',
              'Apply sunscreen before you start — the upper sections offer no shade and reflected heat from the rock is intense.',
              'Cameras and phones only — tripods and selfie sticks are not permitted in the fresco gallery.',
              'The site is open daily 7:00 AM – 5:30 PM. Tickets can be purchased at the entrance gate (card and cash accepted).',
              'Combine with Pidurangala Rock on the same day for the best photographic coverage of the area.',
              'Book a Cultural Triangle combined ticket if visiting Polonnaruwa and Anuradhapura on the same trip — it offers savings.',
            ].map((tip) => (
              <li key={tip} className="flex gap-3 text-gray-700">
                <span className="text-primary font-bold flex-shrink-0">→</span>
                {tip}
              </li>
            ))}
          </ul>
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
          <h2 className="text-2xl font-bold text-accent mb-3">Visit Sigiriya with Lanka Travel Bee</h2>
          <p className="text-gray-600 mb-6 max-w-lg mx-auto">
            Sigiriya features in our Cultural Triangle, Classic Sri Lanka, and 7-Day Heritage tours.
            Our drivers know the best timings and will pair it with the right combination of nearby
            attractions.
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
