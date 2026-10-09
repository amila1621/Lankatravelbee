import { Metadata } from 'next';
import TourDetail, { Tour } from '@/components/pages/tour/TourDetail';
import { getImageUrl } from '@/utils/tourHelpers';

interface Props {
  params: Promise<{ slug: string }>;
}

const toTitle = (slug: string) =>
  slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

async function fetchTour(slug: string): Promise<Tour | null> {
  try {
    const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://lankatravelbee.com/api';
    const res = await fetch(`${apiBase}/tour/${slug}`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

function stripHtml(html: string): string {
  return html.replace(/<\/?[^>]+(>|$)/g, '').trim();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tour = await fetchTour(slug);

  const title = tour?.title || toTitle(slug);
  const rawDesc = tour?.description ? stripHtml(tour.description) : '';
  const description = rawDesc.length > 20
    ? rawDesc.slice(0, 155) + (rawDesc.length > 155 ? '…' : '')
    : `Book the ${title} tour package with Lanka Travel Bee. Expert-guided Sri Lanka tour from Negombo with professional drivers and personalised service.`;
  const imageUrl = tour?.image
    ? getImageUrl(tour.image)
    : 'https://lankatravelbee.com/assets/images/og-image.jpg';
  const canonical = `https://lankatravelbee.com/tour/${slug}`;

  return {
    title: `${title} | Sri Lanka Tour Package | Lanka Travel Bee`,
    description,
    alternates: { canonical },
    openGraph: {
      title: `${title} | Sri Lanka Tour Package | Lanka Travel Bee`,
      description,
      url: canonical,
      siteName: 'Lanka Travel Bee',
      images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Sri Lanka Tour Package | Lanka Travel Bee`,
      description,
      images: [imageUrl],
      site: '@lankatravelbee',
    },
  };
}

export default async function TourDetailPage({ params }: Props) {
  const { slug } = await params;
  const tourData = await fetchTour(slug);

  const title = tourData?.title || toTitle(slug);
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
      <TourDetail initialData={tourData} />
    </>
  );
}
