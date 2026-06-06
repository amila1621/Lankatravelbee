import { Metadata } from 'next';
import TourDetail from '@/components/pages/tour/TourDetail';

interface Props {
  params: Promise<{ slug: string }>;
}

const toTitle = (slug: string) =>
  slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const title = toTitle(slug);

  return {
    title: `${title} | Sri Lanka Tour Package | Lanka Travel Bee`,
    description: `Book the ${title} tour package with Lanka Travel Bee. Expert-guided Sri Lanka tour from Negombo with professional drivers and personalised service.`,
    alternates: {
      canonical: `https://lankatravelbee.com/tour/${slug}`,
    },
  };
}

export default async function TourDetailPage({ params }: Props) {
  const { slug } = await params;
  const title = toTitle(slug);
  const url = `https://lankatravelbee.com/tour/${slug}`;

  const breadcrumbSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://lankatravelbee.com' },
      { '@type': 'ListItem', position: 2, name: 'Tour Packages', item: 'https://lankatravelbee.com/tour-packages' },
      { '@type': 'ListItem', position: 3, name: title, item: url },
    ],
  }).replace(/<\//g, '<\\/');

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbSchema }} />
      <TourDetail />
    </>
  );
}