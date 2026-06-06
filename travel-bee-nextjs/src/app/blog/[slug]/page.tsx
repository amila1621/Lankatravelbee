import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PostDetail, { BlogPost, RelatedPost } from '@/components/pages/blog/PostDetail';

interface Props {
  params: Promise<{ slug: string }>;
}

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  'https://lankatravelbee.com/api';

async function getPost(slug: string): Promise<BlogPost | null> {
  try {
    const res = await fetch(`${API_BASE}/blog/${slug}`, {
      next: { revalidate: 3600 },
    });
    return res.ok ? res.json() : null;
  } catch {
    return null;
  }
}

async function getRelatedPosts(slug: string): Promise<RelatedPost[]> {
  try {
    const res = await fetch(`${API_BASE}/blogs?page=1&per_page=4`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return (data.items ?? data ?? [])
      .filter((p: RelatedPost) => p.slug !== slug)
      .slice(0, 3);
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return {
      title: 'Post Not Found | Lanka Travel Bee Blog',
      alternates: { canonical: `https://lankatravelbee.com/blog/${slug}` },
    };
  }

  const description = post.content
    ? post.content.replace(/<\/?[^>]+(>|$)/g, '').slice(0, 160)
    : `${post.title} — Sri Lanka travel guide by Lanka Travel Bee.`;

  return {
    title: `${post.title} | Lanka Travel Bee Blog`,
    description,
    alternates: {
      canonical: `https://lankatravelbee.com/blog/${slug}`,
    },
    openGraph: {
      title: post.title,
      description,
      type: 'article',
      url: `https://lankatravelbee.com/blog/${slug}`,
      publishedTime: post.created_at,
      modifiedTime: post.updated_at ?? post.created_at,
      ...(post.feature_image && {
        images: [`https://lankatravelbee.com/static/uploads/${post.feature_image}`],
      }),
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;

  const [post, relatedPosts] = await Promise.all([
    getPost(slug),
    getRelatedPosts(slug),
  ]);

  if (!post) notFound();

  const breadcrumbSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://lankatravelbee.com' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://lankatravelbee.com/blog' },
      { '@type': 'ListItem', position: 3, name: post.title, item: `https://lankatravelbee.com/blog/${slug}` },
    ],
  }).replace(/<\//g, '<\\/');

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbSchema }} />
      <PostDetail post={post} relatedPosts={relatedPosts} />
    </>
  );
}
