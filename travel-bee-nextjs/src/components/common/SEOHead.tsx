import { Metadata } from 'next';
import StructuredData from './StructuredData';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'product';
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  section?: string;
  tags?: string[];
  schemaType?: string;
  schemaData?: Record<string, unknown>;
}

export function generateSEOMetadata({
  title = 'Lanka Travel Bee - Discover the Beauty of Sri Lanka',
  description = 'Discover Sri Lanka with Lanka Travel Bee! We offer personalized Sri Lanka tour packages and reliable car and driver hire services in Sri Lanka.',
  keywords,
  image = 'https://lankatravelbee.com/assets/images/og-image.jpg',
  url,
  type = 'website',
  publishedTime,
  modifiedTime,
  author,
  section,
}: SEOHeadProps): Metadata {
  const siteName = 'Lanka Travel Bee';
  const fullTitle = title.includes(siteName) ? title : `${title} | ${siteName}`;
  const canonicalUrl = url || 'https://lankatravelbee.com';

  const metadata: Metadata = {
    title: fullTitle,
    description,
    keywords,
    
    // Open Graph
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: 'en_US',
      type: type as any,
    },

    // Twitter
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image],
      site: '@lankatravelbee',
      creator: '@lankatravelbee',
    },

    // Additional metadata
    alternates: {
      canonical: canonicalUrl,
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },

    // Article specific metadata
    ...(type === 'article' && {
      openGraph: {
        type: 'article',
        title: fullTitle,
        description,
        url: canonicalUrl,
        siteName,
        images: [{ url: image, width: 1200, height: 630, alt: title }],
        ...(publishedTime && { publishedTime }),
        ...(modifiedTime && { modifiedTime }),
        ...(author && { authors: [author] }),
        ...(section && { section }),
      },
    }),
  };

  return metadata;
}

interface SEOComponentProps extends SEOHeadProps {
  children?: React.ReactNode;
}

export default function SEOComponent({ 
  schemaType = 'homepage', 
  schemaData,
  children 
}: SEOComponentProps) {
  return (
    <>
      <StructuredData pageType={schemaType} data={schemaData} />
      {children}
    </>
  );
}