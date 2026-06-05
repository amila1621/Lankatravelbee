import { Metadata } from 'next';
import TourDetail from '@/components/pages/tour/TourDetail';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  return {
    title: `${slug.replace(/-/g, ' ')} - Lanka Travel Bee`,
    description: `Discover the details of our ${slug.replace(/-/g, ' ')} tour package. Plan your perfect Sri Lanka adventure with Lanka Travel Bee.`,
    alternates: {
      canonical: `https://lankatravelbee.com/tour/${slug}`,
    },
  };
}

export default async function TourDetailPage({ params }: Props) {
  return <TourDetail />;
}