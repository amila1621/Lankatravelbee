import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Galle Travel Guide | Dutch Colonial Fort | Lanka Travel Bee',
  description: 'Complete guide to Galle, Sri Lanka. Explore the UNESCO-listed Dutch Fort, colonial ramparts, boutique galleries, and southern beaches. Tours from Negombo.',
  alternates: {
    canonical: 'https://lankatravelbee.com/destinations/galle',
  },
  openGraph: {
    title: "Galle Travel Guide | Sri Lanka's Colonial Fort City",
    description: 'Everything you need to know about visiting Galle Fort — the best-preserved colonial sea fort in Asia.',
    url: 'https://lankatravelbee.com/destinations/galle',
    type: 'article',
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Is Galle Fort worth visiting?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes — Galle Fort is one of Sri Lanka\'s most rewarding destinations for travellers interested in history, architecture, food, and atmosphere. The 16th-century Dutch fortifications enclose a living neighbourhood of colonial buildings, boutique hotels, independent restaurants, galleries, and craft shops. Unlike many historic sites, it is not a museum — people live and work here, giving it an authentic vitality.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long do you need in Galle?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The Fort itself can be explored in 3–4 hours on foot. A half-day is sufficient for the ramparts, lighthouse, Dutch Reformed Church, National Museum, and a coffee stop. A full day allows a leisurely lunch inside the Fort plus the beaches at Unawatuna or Jungle Beach in the afternoon. Many visitors spend 2 nights to also include the surf beaches west of Galle.',
      },
    },
    {
      '@type': 'Question',
      name: 'What are the best beaches near Galle?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Unawatuna (2 km from the Fort) is Galle\'s most popular beach — a shallow bay with calm water and a reef suitable for snorkelling. Jungle Beach (4 km) is smaller and more secluded. Hikkaduwa (18 km north) has the area\'s best surf and an active coral reef. Mirissa (40 km east) is famous for whale watching from November to April.',
      },
    },
    {
      '@type': 'Question',
      name: 'How far is Galle from Colombo and Negombo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Galle is 120 km from Colombo (approximately 2.5 hours on the Southern Expressway E01). From Negombo it is roughly 145 km and 3–3.5 hours. The expressway makes the journey fast and comfortable compared to the old coastal road. The Galle train from Colombo Fort is a scenic alternative, passing through Hikkaduwa and Ambalangoda (about 2.5 hours).',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the best time to visit Galle?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'November to April is the dry season on Sri Lanka\'s southern coast — ideal for Galle and the nearby beaches. December to February is particularly popular. The Galle Literary Festival is held annually in January inside the Fort. Avoid May to October when the southwest monsoon brings heavy rain and rough seas to the south and west coasts.',
      },
    },
  ],
};

const destinationSchema = {
  '@context': 'https://schema.org',
  '@type': 'TouristAttraction',
  name: 'Galle Fort',
  description: 'A UNESCO World Heritage Site on Sri Lanka\'s southwestern tip. A 16th-century Dutch colonial fort enclosing a living neighbourhood of colonial architecture, boutique restaurants, and ocean ramparts.',
  url: 'https://lankatravelbee.com/destinations/galle',
  touristType: ['History', 'Architecture', 'Food', 'Shopping', 'Beach'],
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '6.0253',
    longitude: '80.2170',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Galle',
    addressRegion: 'Southern Province',
    addressCountry: 'LK',
  },
};

const faqSchemaStr = JSON.stringify(faqSchema).replace(/<\//g, '<\\/');
const destSchemaStr = JSON.stringify(destinationSchema).replace(/<\//g, '<\\/');

export default function GallePage() {
  return (
    <main className="bg-gray-50 min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: destSchemaStr }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqSchemaStr }} />

      <section className="bg-gradient-to-r from-primary to-primary/80 text-white py-16">
        <div className="container mx-auto px-4">
          <nav className="text-sm text-white/70 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>{' / '}
            <Link href="/destinations" className="hover:text-white">Destinations</Link>{' / '}
            <span className="text-white">Galle</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">Galle</h1>
          <p className="text-xl text-white/90 mb-1">Sri Lanka's Dutch Colonial Fort City</p>
          <p className="text-white/70">Southern Province · UNESCO World Heritage Site · 120 km from Colombo</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 max-w-4xl">

        <div className="bg-white rounded-xl shadow-sm p-6 mb-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Best Time', value: 'Nov – Apr' },
            { label: 'Fort Entry', value: 'Free' },
            { label: 'From Colombo', value: '120 km / 2.5 hrs' },
            { label: 'Nearest Beach', value: 'Unawatuna 2 km' },
          ].map(({ label, value }) => (
            <div key={label} className="text-center">
              <div className="text-primary font-bold text-lg">{value}</div>
              <div className="text-gray-500 text-sm">{label}</div>
            </div>
          ))}
        </div>

        <section className="mb-10">
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            Galle Fort stands on a rocky peninsula at the southwestern tip of Sri Lanka, its massive
            stone ramparts meeting the Indian Ocean on three sides. The Dutch East India Company
            (VOC) built the current fortifications in 1663 on the foundations of an earlier Portuguese
            fort, creating what is now the best-preserved colonial sea fort in Asia and a UNESCO
            World Heritage Site since 1988.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            What makes Galle Fort exceptional is that it is not a museum piece — it is a living,
            working neighbourhood. Within the 36-hectare enclosure, several hundred Sri Lankan
            families still live in Dutch-era houses with high-ceilinged rooms, carved doorways, and
            inner courtyards. Alongside them, the past two decades have brought boutique hotels in
            restored colonial mansions, independent restaurants serving everything from hoppers to
            Japanese cuisine, jewellery workshops, art galleries, and some of the best craft and
            design shops in Sri Lanka.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            Walking the ramparts at sunset — with the lighthouse lit, fishing boats returning to
            the harbour below, and the old town glowing behind you — is one of the most atmospheric
            experiences on the island.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-accent mb-4">History of Galle Fort</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            The Portuguese established a trading post at Galle in 1505 after accidentally landing
            in the harbour during a storm. They built a small fort in 1588 which the Dutch captured
            in 1640, but it was after 1663 that the serious fortification work began. The Dutch
            VOC spent decades constructing the current walls — up to 3 metres thick in places —
            enclosing the entire peninsula with a system of bastions, moats, and glacis designed
            to withstand sustained artillery bombardment.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Inside the fort, the Dutch built a grid of streets, a Reformed Church (1755), a hospital,
            warehouses, officer's quarters, and civilian homes. The street grid they laid out still
            defines the Fort today. The British took control in 1796 with barely a shot fired — the
            Dutch had already evacuated — and added their own administrative buildings and the
            lighthouse (1938) while leaving the Dutch residential architecture largely intact.
          </p>
          <p className="text-gray-700 leading-relaxed">
            The 2004 Indian Ocean tsunami, which devastated much of Sri Lanka\'s southern coastline,
            barely touched the Fort — the thick stone walls and elevated ground protected the
            interior. This contrast between the destruction outside and the preservation inside
            contributed significantly to renewed international interest in the site\'s architectural
            heritage.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-accent mb-6">What to See Inside the Fort</h2>
          <div className="space-y-5">
            {[
              {
                name: 'The Ramparts',
                desc: 'A 1.3 km walk around the top of the fort walls, passing nine bastions with views over the harbour, the old town, and the open ocean. The stretch from Flag Rock to the lighthouse is the most scenic. Sunset here is exceptional.',
              },
              {
                name: 'Dutch Reformed Church (1755)',
                desc: 'The oldest Protestant church in Sri Lanka, still in active use. The floor is paved with 17th and 18th century gravestones of VOC officers and their families. The cemetery beside it is the most complete Dutch-era graveyard in Asia.',
              },
              {
                name: 'Galle National Museum',
                desc: 'Located in the old Dutch Government House, the museum covers Galle\'s maritime history, the VOC period, the gem trade, and colonial-era artefacts including original VOC navigational instruments.',
              },
              {
                name: 'Galle Lighthouse',
                desc: 'Built in 1938 on the site of an earlier Portuguese lighthouse, the current structure is 26 metres tall and the oldest functioning lighthouse in Sri Lanka. The surrounding area is a popular sunset viewpoint.',
              },
              {
                name: 'Pedlar Street & Leyn Baan Street',
                desc: 'The Fort\'s main commercial streets, lined with jewellers (Galle is famous for blue sapphires and moonstones), tailors, batik shops, spice stores, and art galleries housed in restored Dutch colonial buildings.',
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
          <h2 className="text-2xl font-bold text-accent mb-4">Beaches Near Galle</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Galle itself does not have a swimming beach — the Fort occupies the coastal headland.
            But several excellent beaches are within easy reach by tuk-tuk or taxi:
          </p>
          <ul className="space-y-3">
            {[
              'Unawatuna (2 km east): A horseshoe bay protected by a reef, calm and good for snorkelling. Popular and sometimes crowded in peak season but excellent for families.',
              'Jungle Beach (4 km east): Smaller and more secluded than Unawatuna, with a natural wooded backdrop and clearer water for swimming.',
              'Dalawella Beach (3 km east): Known for the swing over the water that has become a popular photograph — quieter than Unawatuna with fewer vendors.',
              'Hikkaduwa (18 km north): A surfing beach and coral reef snorkelling spot. Busier and more commercial than Galle\'s southern beaches but with more activity options.',
            ].map((b) => (
              <li key={b} className="flex gap-3 text-gray-700">
                <span className="text-primary font-bold flex-shrink-0">→</span>
                {b}
              </li>
            ))}
          </ul>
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
          <h2 className="text-2xl font-bold text-accent mb-3">Visit Galle with Lanka Travel Bee</h2>
          <p className="text-gray-600 mb-6 max-w-lg mx-auto">
            Galle features in our Southern Explorer, Classic Sri Lanka, and custom coast tours.
            Our drivers know the best entry points, parking, and timing for a relaxed Fort visit.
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
