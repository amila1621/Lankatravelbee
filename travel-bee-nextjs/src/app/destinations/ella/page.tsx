import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Ella Travel Guide | Sri Lanka Mountain Village | Lanka Travel Bee',
  description: 'Complete guide to Ella, Sri Lanka. Nine Arch Bridge, Little Adam\'s Peak, Ella Rock, Ravana Falls, and tea estates. Hikes and tours from Negombo.',
  alternates: {
    canonical: 'https://lankatravelbee.com/destinations/ella',
  },
  openGraph: {
    title: "Ella Travel Guide | Sri Lanka's Mountain Escape",
    description: 'Everything you need to know about visiting Ella — the cool mountain village surrounded by tea estates, waterfalls, and jungle-covered peaks.',
    url: 'https://lankatravelbee.com/destinations/ella',
    type: 'article',
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How do you get from Colombo to Ella by train?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The Colombo Fort to Ella train journey takes 6–7 hours and passes through Kandy, Nanuoya, and Haputale on what is widely considered one of the world\'s most scenic rail routes. The Udarata Menike (train 1005) departs Colombo Fort at 5:55 AM and arrives Ella around 2:00 PM. Book second-class reserved or observation car seats in advance through the Sri Lanka Railways website.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the best time to photograph the Nine Arch Bridge?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The best light for the Nine Arch Bridge is between 8:30 AM and 11:00 AM when the sun illuminates the arches from the east. The train passes over the bridge several times daily — the most popular train crossing for photographers is around 9:15 AM (southbound) and 2:15 PM (northbound), though times vary seasonally. Check the Sri Lanka Railways timetable for the current schedule.',
      },
    },
    {
      '@type': 'Question',
      name: 'How difficult is the hike to Ella Rock?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ella Rock is a moderately challenging 9 km return hike with an elevation gain of about 400 metres. The trail begins near the train tracks south of Ella town and takes 3–4 hours return. Sections of the trail are unmarked and require careful navigation — consider hiring a local guide from Ella town for the first visit. Wear closed shoes and bring water.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you visit Ella as a day trip from Colombo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A day trip from Colombo to Ella is technically possible by private car (180 km, about 4.5 hours each way) but is exhausting and leaves very little time in the village. Most visitors spend at least 2 nights in Ella to complete the Nine Arch Bridge walk, Little Adam\'s Peak, and one other activity. The train journey itself is worth the overnight stay.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the weather like in Ella?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ella sits at around 1,000 metres elevation, making it noticeably cooler than the coast — typically 18–25°C during the day. January to March and June to September are the driest periods. The southwest monsoon brings heavy rain from April to June; the inter-monsoon can cause afternoon mist and showers year-round. Pack a light layer for evenings.',
      },
    },
  ],
};

const destinationSchema = {
  '@context': 'https://schema.org',
  '@type': 'TouristAttraction',
  name: 'Ella',
  description: 'A mountain village in Sri Lanka\'s Uva Province surrounded by tea estates, waterfalls, and dramatic ravines. Famous for the Nine Arch Bridge and scenic hiking trails.',
  url: 'https://lankatravelbee.com/destinations/ella',
  touristType: ['Adventure', 'Nature', 'Photography', 'Hiking', 'Rail Travel'],
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '6.8667',
    longitude: '81.0466',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Ella',
    addressRegion: 'Uva Province',
    addressCountry: 'LK',
  },
};

const faqSchemaStr = JSON.stringify(faqSchema).replace(/<\//g, '<\\/');
const destSchemaStr = JSON.stringify(destinationSchema).replace(/<\//g, '<\\/');

export default function EllaPage() {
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
            <span className="text-white">Ella</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">Ella</h1>
          <p className="text-xl text-white/90 mb-1">Sri Lanka's Mountain Escape</p>
          <p className="text-white/70">Uva Province · 1,000 m elevation · 180 km from Colombo</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 max-w-4xl">

        {/* Quick Facts */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Best Time', value: 'Jan–Mar, Jun–Sep' },
            { label: 'Temperature', value: '18–25 °C' },
            { label: 'From Colombo', value: '180 km / 4.5 hrs' },
            { label: 'Train Journey', value: '6–7 hours' },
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
            At an elevation of around 1,000 metres in Sri Lanka's Uva Province, Ella is a small
            hill-country town of extraordinary visual appeal. Surrounded on all sides by rolling
            tea estates, mist-draped jungle, and dramatic mountain ridges, it provides a cool and
            refreshing contrast to the heat of the coast or the cultural intensity of the ancient
            cities further north.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            Ella only rose to global traveller prominence in the 2010s, when photographs of the
            Nine Arch Bridge — a 1921 colonial viaduct spanning a jungle ravine — began circulating
            widely. The bridge, with a train crossing the arches against a backdrop of green hills
            and tea bushes, became one of Sri Lanka\'s most shared travel images. But Ella offers
            much more than one photogenic structure: it is a genuine hiking destination, a gateway
            to the tea country, and one of the best starting points for Sri Lanka\'s most scenic
            train journeys.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            The village itself remains small and walkable, with guesthouses, cafes, and restaurants
            clustered along the main street. The atmosphere is relaxed and genuinely friendly —
            Ella attracts independent travellers who tend to stay longer than planned.
          </p>
        </section>

        {/* Nine Arch Bridge */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-accent mb-4">The Nine Arch Bridge</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Built in 1921 during British colonial rule, the Nine Arch Bridge — formally called the
            Demodara Nine Arch Bridge — is one of the finest examples of colonial railway engineering
            in Asia. The structure spans 91 metres across a forested gorge using nine semi-circular
            arches of solid brick and cement, constructed without a single piece of steel reinforcement.
            The lead engineer, H.F. Marwood, reportedly redesigned the bridge at the last moment
            when a shipment of steel from Britain failed to arrive due to the outbreak of the First
            World War.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            The bridge is a 20-minute walk from Ella town along the railway tracks (walking on the
            tracks is local practice but requires caution — trains run at low speed through the area
            but the tunnels are narrow). The best viewing position is from the tea estate hillside
            above and to the west of the bridge, which requires a short scramble up a path through
            the bushes. Local boys often position themselves there to help direct visitors to the
            optimal photo spot.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Early morning (8:30–11:00 AM) offers the best light from the east, and the Colombo-bound
            morning train crosses the bridge with characteristic blue carriages. Afternoon light is
            softer and golden but comes from behind the bridge if you\'re at the standard viewpoint.
          </p>
        </section>

        {/* Hikes */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-accent mb-6">Hiking Around Ella</h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">Little Adam\'s Peak (2.6 km one way)</h3>
              <p className="text-gray-700 leading-relaxed">
                The most popular hike from Ella town, Little Adam\'s Peak is a 1.5–2 hour return walk
                through tea estates to a summit with panoramic views over the Ella Gap — the valley
                that opens dramatically to the south towards the lowlands. The trail starts behind
                98 Acres Resort and is well-signposted. The climb gains about 160 metres of elevation,
                making it accessible for most fitness levels. Go early for cloud-free views; by late
                morning the valley frequently fills with mist.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">Ella Rock (9 km return)</h3>
              <p className="text-gray-700 leading-relaxed">
                A more challenging full-morning hike to the highest peak visible from Ella town. The
                trail begins at the railway cutting south of Ella station, crosses the tracks, and
                climbs steeply through pine forest and jungle to a rocky summit at 1,041 metres. The
                views from the top — encompassing Ella Gap, the southern lowlands, and the tea-covered
                hillsides — are extraordinary. Allow 3–4 hours return. The trail is partially unmarked;
                a local guide (available for hire in Ella town) is recommended.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-primary mb-2">Ravana Ella Falls</h3>
              <p className="text-gray-700 leading-relaxed">
                Sri Lanka\'s widest waterfall, Ravana Ella, drops 25 metres over a broad basalt cliff
                face about 6 km south of Ella town on the A23 highway. The falls are accessible by
                tuk-tuk (10 minutes from Ella) and popular for swimming in the pool at the base. The
                surrounding area features the Ravana Ella Cave — mythologically associated with the
                Ramayana legend — and a viewpoint over the waterfall from above. Best visited after
                wet season (October–December) when flow is at its strongest.
              </p>
            </div>
          </div>
        </section>

        {/* Tea Country */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-accent mb-4">Tea Estates and Factory Tours</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Ella sits in the heart of Uva Province, one of Sri Lanka\'s three main tea-producing
            regions alongside Nuwara Eliya (Dimbula) and the Kandy hill country. The Uva style is
            bold and brisk, typically medium-bodied with a characteristic astringency that tea
            connoisseurs highly prize. The climate here — with strong monsoon winds from both the
            southwest and northeast — stresses the tea bushes in a way that concentrates flavour in
            a phenomenon known as the Uva weather.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Several working tea estates near Ella offer factory tours where visitors can walk through
            the production process from withering racks to rolling machines, fermentation rooms, and
            drying chambers. The Newburgh Green Tea factory and the Uva Halpewatte Tea Factory both
            offer guided tours and tastings. Most tours last 30–45 minutes and cost a nominal fee.
          </p>
          <p className="text-gray-700 leading-relaxed">
            A walk through the tea estate rows between Little Adam\'s Peak and the village at any
            time of day — watching the Tamil tea pickers moving through the rows with their wicker
            baskets — gives a direct encounter with an industry that has shaped Sri Lanka\'s landscape,
            economy, and identity for nearly 175 years.
          </p>
        </section>

        {/* Getting There */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-accent mb-4">Getting to Ella</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>By train:</strong> The train from Colombo Fort to Ella is a genuine travel
            experience in its own right. The route via Kandy and the Uva highlands passes through
            some of the most spectacular mountain scenery in South Asia — deep ravines, arched
            viaducts, tunnels cut through granite ridges, and an endless procession of tea-covered
            hillsides. The Udarata Menike (5:55 AM from Colombo Fort) and Podi Menike (8:45 AM)
            both serve Ella. Book reserved second-class or the observation car well in advance,
            especially during the December–February season.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>By private car:</strong> From Negombo or Colombo, the A1 highway through
            Nuwara Eliya reaches Ella in 4.5–5.5 hours depending on traffic. The mountain road
            section from Nuwara Eliya is scenic but narrow and takes longer than the distance
            suggests. Having a private driver allows stops at Nuwara Eliya, viewpoints, and
            tea factories en route.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Most tour packages combine Ella with a train journey from Nuwara Eliya (1.5 hours) or
            Kandy (3.5 hours) — arriving by train and departing by road, or vice versa.
          </p>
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
          <h2 className="text-2xl font-bold text-accent mb-3">Explore Ella with Lanka Travel Bee</h2>
          <p className="text-gray-600 mb-6 max-w-lg mx-auto">
            Ella features in our Hill Country, Classic Sri Lanka, and 10-Day Grand Tour packages.
            We arrange private cars, train bookings, and guided hikes tailored to your itinerary.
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
