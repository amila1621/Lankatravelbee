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
      lastModified: post.updated_at || post.created_at || '2025-06-01',
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }));
  } catch (error) {
    console.warn('Failed to fetch blog routes for sitemap:', error);
    // Fallback to static routes
    return [
      {
        url: `${baseUrl}/blog/best-places-to-visit-in-sri-lanka`,
        lastModified: '2025-06-01',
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
      lastModified: tour.updated_at || tour.created_at || '2025-06-01',
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }));
  } catch (error) {
    console.warn('Failed to fetch tour routes for sitemap:', error);
    return [
      {
        url: `${baseUrl}/tour/cultural-triangle-tour`,
        lastModified: '2025-06-01',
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
      lastModified: excursion.updated_at || excursion.created_at || '2025-06-01',
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }));
  } catch (error) {
    console.warn('Failed to fetch special excursion routes for sitemap:', error);
    return [
      {
        url: `${baseUrl}/special-excursion/whale-watching`,
        lastModified: '2025-06-01',
        changeFrequency: 'monthly' as const,
        priority: 0.6,
      },
    ];
  }
}

// Dynamic sitemap generation with API integration
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://lankatravelbee.com';

  // Static routes with real last-modified dates (not fabricated)
  const staticRoutes = [
    {
      url: baseUrl,
      lastModified: '2026-06-05',
      changeFrequency: 'weekly' as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: '2025-06-01',
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: '2025-06-01',
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tour-packages`,
      lastModified: '2026-06-05',
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/tour-packages/economy`,
      lastModified: '2026-01-01',
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tour-packages/value`,
      lastModified: '2026-01-01',
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tour-packages/luxury`,
      lastModified: '2026-01-01',
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tour-packages/special`,
      lastModified: '2026-01-01',
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/special-tours`,
      lastModified: '2026-06-05',
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/special-tours/wellness`,
      lastModified: '2025-10-01',
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/special-tours/podi-ride`,
      lastModified: '2025-10-01',
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/special-tours/food-tour`,
      lastModified: '2025-10-01',
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/car-rentals`,
      lastModified: '2026-06-05',
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: '2026-06-05',
      changeFrequency: 'daily' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/request-quote`,
      lastModified: '2025-06-01',
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    // Destination guides — created 2026-06-05
    {
      url: `${baseUrl}/destinations`,
      lastModified: '2026-06-05',
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/destinations/sigiriya`,
      lastModified: '2026-06-05',
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/destinations/ella`,
      lastModified: '2026-06-05',
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/destinations/yala`,
      lastModified: '2026-06-05',
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/destinations/galle`,
      lastModified: '2026-06-05',
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/destinations/kandy`,
      lastModified: '2026-06-05',
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/destinations/arugam-bay`,
      lastModified: '2026-06-05',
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