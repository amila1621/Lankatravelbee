/**
 * Metadata Service - Optimized for performance
 * Uses cache and minimal data fetching for SEO metadata
 */

interface TourMetadata {
  id: string;
  name: string;
  description: string;
  image_url?: string;
  duration?: string;
  price?: number;
  keywords?: string[];
  location?: string;
  category?: string;
}

interface BlogMetadata {
  id: string;
  title: string;
  excerpt: string;
  featured_image?: string;
  author?: string;
  published_date?: string;
  updated_date?: string;
  meta_keywords?: string;
  category?: string;
}

// Cache for metadata to avoid repeated API calls
const metadataCache = new Map<string, { data: unknown; timestamp: number }>();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

/**
 * Fetch tour metadata with caching
 */
export async function fetchTourMetadata(slug: string): Promise<TourMetadata | null> {
  const cacheKey = `tour-${slug}`;
  const cached = metadataCache.get(cacheKey);
  
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data;
  }

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/tours/slug/${slug}`,
      {
        headers: {
          'Accept': 'application/json',
          'Cache-Control': 'max-age=300', // 5 minutes
        },
        // Only fetch essential fields for metadata
        next: { 
          revalidate: 300, // 5 minutes
          tags: [`tour-${slug}`]
        }
      }
    );

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    const metadata: TourMetadata = {
      id: data.id,
      name: data.name || data.title,
      description: data.description || data.short_description,
      image_url: data.image_url || data.featured_image,
      duration: data.duration,
      price: data.price_per_person || data.price,
      location: data.location || data.destination,
      category: data.category,
      keywords: data.meta_keywords?.split(',').map(k => k.trim()) || []
    };

    // Cache the result
    metadataCache.set(cacheKey, {
      data: metadata,
      timestamp: Date.now()
    });

    return metadata;
  } catch (error) {
    console.warn(`Failed to fetch tour metadata for ${slug}:`, error);
    return null;
  }
}

/**
 * Fetch blog metadata with caching
 */
export async function fetchBlogMetadata(slug: string): Promise<BlogMetadata | null> {
  const cacheKey = `blog-${slug}`;
  const cached = metadataCache.get(cacheKey);
  
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data;
  }

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/blog/slug/${slug}`,
      {
        headers: {
          'Accept': 'application/json',
          'Cache-Control': 'max-age=300',
        },
        next: { 
          revalidate: 300,
          tags: [`blog-${slug}`]
        }
      }
    );

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    const metadata: BlogMetadata = {
      id: data.id,
      title: data.title,
      excerpt: data.excerpt || data.short_description || data.description,
      featured_image: data.featured_image || data.image_url,
      author: data.author?.name || data.author || 'Lanka Travel Bee',
      published_date: data.published_date || data.created_at,
      updated_date: data.updated_date || data.updated_at,
      meta_keywords: data.meta_keywords,
      category: data.category?.name || data.category
    };

    metadataCache.set(cacheKey, {
      data: metadata,
      timestamp: Date.now()
    });

    return metadata;
  } catch (error) {
    console.warn(`Failed to fetch blog metadata for ${slug}:`, error);
    return null;
  }
}

/**
 * Generate optimized keywords for tours
 */
export function generateTourKeywords(tour: TourMetadata): string {
  const keywords = [
    'Sri Lanka tours',
    'Sri Lanka travel',
    'Lanka Travel Bee',
    tour.location && `${tour.location} tours`,
    tour.category && `${tour.category} tours`,
    tour.duration && `${tour.duration} tour`,
    'Ceylon tours',
    'Sri Lanka vacation packages'
  ].filter(Boolean);

  if (tour.keywords?.length) {
    keywords.push(...tour.keywords);
  }

  return keywords.join(', ');
}

/**
 * Generate optimized keywords for blog posts
 */
export function generateBlogKeywords(blog: BlogMetadata): string {
  const keywords = [
    'Sri Lanka travel blog',
    'Sri Lanka travel tips',
    'Lanka Travel Bee blog',
    blog.category && `${blog.category} Sri Lanka`,
    'Ceylon travel guide',
    'Sri Lanka tourism'
  ].filter(Boolean);

  if (blog.meta_keywords) {
    keywords.push(blog.meta_keywords);
  }

  return keywords.join(', ');
}

/**
 * Fallback metadata for when API fails
 */
export const fallbackTourMetadata = (slug: string) => ({
  title: `${slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} - Lanka Travel Bee`,
  description: `Discover our ${slug.replace(/-/g, ' ')} tour package. Experience the best of Sri Lanka with professional guides and comfortable accommodations.`,
  keywords: `Sri Lanka tours, ${slug.replace(/-/g, ' ')}, Ceylon tours, Lanka Travel Bee`
});

export const fallbackBlogMetadata = (slug: string) => ({
  title: `${slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} - Lanka Travel Bee Blog`,
  description: `Read about ${slug.replace(/-/g, ' ')} and discover valuable travel insights for your Sri Lanka adventure.`,
  keywords: `Sri Lanka travel blog, ${slug.replace(/-/g, ' ')}, travel tips, Lanka Travel Bee`
});