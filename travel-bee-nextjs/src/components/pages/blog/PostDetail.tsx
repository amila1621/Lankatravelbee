import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Breadcrumb from '@/components/common/Breadcrumb';
import ClientImage from '@/components/common/ClientImage';
import { getImageUrl } from '@/utils/tourHelpers';

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  content: string;
  created_at: string;
  updated_at: string | null;
  feature_image: string | null;
  gallery_image_1: string | null;
  gallery_image_2: string | null;
  gallery_image_3: string | null;
}

export interface RelatedPost {
  id: number;
  title: string;
  slug: string;
  feature_image: string | null;
  created_at: string;
}

interface Props {
  post: BlogPost;
  relatedPosts: RelatedPost[];
}

const formatDate = (dateStr: string) => {
  try {
    return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  } catch {
    return dateStr;
  }
};

const PostDetail = ({ post, relatedPosts }: Props) => {
  const articleSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    url: `https://lankatravelbee.com/blog/${post.slug}`,
    headline: post.title,
    description: post.content
      ? post.content.replace(/<\/?[^>]+(>|$)/g, '').slice(0, 160)
      : `${post.title} — Sri Lanka travel insights from Lanka Travel Bee.`,
    image: post.feature_image
      ? `https://lankatravelbee.com/static/uploads/${post.feature_image}`
      : 'https://lankatravelbee.com/images/Travel_Bee_Logo.png',
    datePublished: post.created_at,
    dateModified: post.updated_at || post.created_at,
    author: {
      '@type': 'Organization',
      name: 'Lanka Travel Bee Editorial Team',
      url: 'https://lankatravelbee.com/about',
    },
    publisher: {
      '@id': 'https://lankatravelbee.com#organization',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://lankatravelbee.com/blog/${post.slug}`,
    },
    inLanguage: 'en',
  }).replace(/<\//g, '<\\/');

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: articleSchema }} />
      <div className="min-h-screen bg-gray-50">
        <div className="bg-gradient-to-r from-primary to-primary/80 text-white">
          <div className="container mx-auto rounded-lg px-4 py-8 md:py-12">
            <Breadcrumb
              title={post.title}
              items={[
                { name: 'Home', path: '/' },
                { name: 'Blog', path: '/blog' },
                { name: post.title, path: `/blog/${post.slug}` },
              ]}
              lightMode
            />
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">{post.title}</h1>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-gray-600 mb-6">
                <span className="text-sm font-medium">By Lanka Travel Bee Editorial Team</span>
                <span className="text-gray-300">|</span>
                <time className="text-sm" dateTime={post.created_at}>
                  Published {formatDate(post.created_at)}
                </time>
                {post.updated_at && post.updated_at !== post.created_at && (
                  <>
                    <span className="text-gray-300">|</span>
                    <time className="text-sm" dateTime={post.updated_at}>
                      Last updated {formatDate(post.updated_at)}
                    </time>
                  </>
                )}
              </div>

              {post.feature_image && (
                <ClientImage
                  src={getImageUrl(post.feature_image)}
                  alt={post.title}
                  className="w-full h-auto rounded-lg mb-6 shadow-md object-cover"
                  fallback="/images/blog-inner.avif"
                />
              )}

              <div
                className="blog-content"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {(post.gallery_image_1 || post.gallery_image_2 || post.gallery_image_3) && (
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <h3 className="text-2xl font-semibold mb-4">Gallery</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {post.gallery_image_1 && (
                      <ClientImage
                        src={getImageUrl(post.gallery_image_1)}
                        alt="Gallery Image 1"
                        className="w-full h-52 object-cover rounded-lg shadow-md"
                        fallback="/images/blog-inner.avif"
                      />
                    )}
                    {post.gallery_image_2 && (
                      <ClientImage
                        src={getImageUrl(post.gallery_image_2)}
                        alt="Gallery Image 2"
                        className="w-full h-52 object-cover rounded-lg shadow-md"
                        fallback="/images/blog-inner.avif"
                      />
                    )}
                    {post.gallery_image_3 && (
                      <ClientImage
                        src={getImageUrl(post.gallery_image_3)}
                        alt="Gallery Image 3"
                        className="w-full h-52 object-cover rounded-lg shadow-md"
                        fallback="/images/blog-inner.avif"
                      />
                    )}
                  </div>
                </div>
              )}

              <div className="mt-8">
                <Link
                  href="/blog"
                  className="inline-flex items-center px-4 py-2 bg-white border border-primary text-primary font-medium rounded-md hover:bg-gray-50 transition-colors"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Blog
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="sticky top-6">
                {relatedPosts.length > 0 && (
                  <div className="bg-gray-50 rounded-lg p-6 shadow-sm">
                    <h3 className="text-xl font-semibold mb-4 pb-2 border-b border-gray-200">
                      Related Posts
                    </h3>
                    <div className="space-y-4">
                      {relatedPosts.map((related) => (
                        <div
                          key={related.id}
                          className="bg-white rounded-lg shadow-sm overflow-hidden"
                        >
                          {related.feature_image && (
                            <Link href={`/blog/${related.slug}`}>
                              <ClientImage
                                src={getImageUrl(related.feature_image)}
                                alt={related.title}
                                className="w-full h-40 object-cover"
                                fallback="/images/blog-inner.avif"
                              />
                            </Link>
                          )}
                          <div className="p-4">
                            <h4 className="font-medium mb-2">
                              <Link
                                href={`/blog/${related.slug}`}
                                className="text-accent-color hover:text-accent-color-hover transition-colors"
                              >
                                {related.title}
                              </Link>
                            </h4>
                            <span className="text-xs text-gray-500">{formatDate(related.created_at)}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PostDetail;
