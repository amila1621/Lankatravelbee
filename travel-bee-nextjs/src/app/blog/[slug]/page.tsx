import { Metadata } from 'next';
import BlogPost from '@/components/pages/blog/PostDetail';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  return {
    title: `${slug.replace(/-/g, ' ')} - Lanka Travel Bee Blog`,
    description: `Read our blog post about ${slug.replace(/-/g, ' ')}. Travel insights and tips for Sri Lanka.`,
    alternates: {
      canonical: `https://lankatravelbee.com/blog/${slug}`,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  return <BlogPost />;
}