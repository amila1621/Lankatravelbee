import { MetadataRoute } from 'next';

// Helper functions to fetch dynamic content
async function fetchBlogRoutes(baseUrl: string): Promise<MetadataRoute.Sitemap> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL || '/api'}/blog`, {
      next: { revalidate: 3600 }, // Revalidate every hour
    });
    
    if (!response.ok) throw new Error('Failed to fetch blog posts');
    
    const posts = await response.json();
    return posts.map((post: any) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: post.updated_at || post.created_at || new Date().toISOString(),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }));
  } catch (error) {
    console.warn('Failed to fetch blog routes for sitemap:', error);
    // Fallback to static routes
    return [
      {
        url: `${baseUrl}/blog/best-places-to-visit-in-sri-lanka`,
        lastModified: new Date().toISOString(),
        changeFrequency: 'monthly' as const,
        priority: 0.6,
      },
    ];
  }
}

async function fetchTourRoutes(baseUrl: string): Promise<MetadataRoute.Sitemap> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL || '/api'}/tours`, {
      next: { revalidate: 3600 },
    });
    
    if (!response.ok) throw new Error('Failed to fetch tours');
    
    const tours = await response.json();
    return tours.map((tour: any) => ({
      url: `${baseUrl}/tour/${tour.slug}`,
      lastModified: tour.updated_at || tour.created_at || new Date().toISOString(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }));
  } catch (error) {
    console.warn('Failed to fetch tour routes for sitemap:', error);
    return [
      {
        url: `${baseUrl}/tour/cultural-triangle-tour`,
        lastModified: new Date().toISOString(),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      },
    ];
  }
}

async function fetchSpecialExcursionRoutes(baseUrl: string): Promise<MetadataRoute.Sitemap> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL || '/api'}/special-excursions`, {
      next: { revalidate: 3600 },
    });
    
    if (!response.ok) throw new Error('Failed to fetch special excursions');
    
    const excursions = await response.json();
    return excursions.map((excursion: any) => ({
      url: `${baseUrl}/special-excursion/${excursion.slug}`,
      lastModified: excursion.updated_at || excursion.created_at || new Date().toISOString(),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }));
  } catch (error) {
    console.warn('Failed to fetch special excursion routes for sitemap:', error);
    return [
      {
        url: `${baseUrl}/special-excursion/whale-watching`,
        lastModified: new Date().toISOString(),
        changeFrequency: 'monthly' as const,
        priority: 0.6,
      },
    ];
  }
}

// Dynamic sitemap generation with API integration
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://lankatravelbee.com';
  const currentDate = new Date().toISOString();

  // Static routes
  const staticRoutes = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tour-packages`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/tour-packages/economy`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tour-packages/value`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tour-packages/luxury`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tour-packages/special`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/special-tours`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/special-tours/wellness`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/car-rentals`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: currentDate,
      changeFrequency: 'daily' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/request-quote`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
  ];

  // Fetch dynamic content from API
  const dynamicBlogRoutes = await fetchBlogRoutes(baseUrl);
  const dynamicTourRoutes = await fetchTourRoutes(baseUrl);
  const dynamicSpecialExcursionRoutes = await fetchSpecialExcursionRoutes(baseUrl);

  // Combine all routes
  return [
    ...staticRoutes,
    ...dynamicBlogRoutes,
    ...dynamicTourRoutes,
    ...dynamicSpecialExcursionRoutes,
  ];
}