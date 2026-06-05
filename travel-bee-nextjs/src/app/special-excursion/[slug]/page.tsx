import { Metadata } from 'next';
import SpecialExcursionDetail from '@/components/pages/special-tours/SpecialExcursionDetail';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  return {
    title: `${slug.replace(/-/g, ' ')} - Lanka Travel Bee`,
    description: `Discover the details of our ${slug.replace(/-/g, ' ')} special excursion. Unique experiences in Sri Lanka.`,
    alternates: {
      canonical: `https://lankatravelbee.com/special-excursion/${slug}`,
    },
  };
}

export default async function SpecialExcursionPage({ params }: Props) {
  return <SpecialExcursionDetail />;
}