'use client';

import Link from 'next/link';
import { ArrowRight, MapPin, Calendar, Users, Star } from 'lucide-react';

interface LinkItem {
  href: string;
  title: string;
  description?: string;
  category?: string;
  image?: string;
  priority?: 'high' | 'medium' | 'low';
}

interface InternalLinksProps {
  currentPage: string;
  links?: LinkItem[];
  title?: string;
  className?: string;
  showIcon?: boolean;
  variant?: 'card' | 'list' | 'inline';
}

// Predefined internal linking strategies
const linkStrategies = {
  homepage: [
    {
      href: '/tour-packages',
      title: 'Explore Tour Packages',
      description: 'Discover our comprehensive Sri Lanka tour packages from economy to luxury',
      category: 'Tours',
      priority: 'high' as const,
    },
    {
      href: '/car-rentals',
      title: 'Car Rental Services',
      description: 'Professional driver services and vehicle rentals across Sri Lanka',
      category: 'Transport',
      priority: 'high' as const,
    },
    {
      href: '/special-tours',
      title: 'Special Experiences',
      description: 'Unique cultural and wellness experiences in Sri Lanka',
      category: 'Special',
      priority: 'medium' as const,
    },
    {
      href: '/blog',
      title: 'Travel Guides & Tips',
      description: 'Expert insights and travel guides for your Sri Lankan adventure',
      category: 'Blog',
      priority: 'medium' as const,
    },
  ],
  tourPackages: [
    {
      href: '/tour-packages/economy',
      title: 'Economy Tours',
      description: 'Budget-friendly tours without compromising on experience',
      category: 'Economy',
      priority: 'high' as const,
    },
    {
      href: '/tour-packages/luxury',
      title: 'Luxury Tours',
      description: 'Premium experiences with finest accommodations',
      category: 'Luxury',
      priority: 'high' as const,
    },
    {
      href: '/tour-packages/value',
      title: 'Value Tours',
      description: 'Perfect balance of comfort and affordability',
      category: 'Value',
      priority: 'high' as const,
    },
    {
      href: '/tour-packages/special',
      title: 'Special Tours',
      description: 'Uniquely curated experiences for memorable journeys',
      category: 'Special',
      priority: 'high' as const,
    },
    {
      href: '/car-rentals',
      title: 'Transportation Services',
      description: 'Reliable car rental with professional drivers',
      category: 'Transport',
      priority: 'medium' as const,
    },
  ],
  carRentals: [
    {
      href: '/tour-packages',
      title: 'Tour Packages',
      description: 'Combine your car rental with our tour packages',
      category: 'Tours',
      priority: 'high' as const,
    },
    {
      href: '/special-tours',
      title: 'Special Excursions',
      description: 'Day trips and special experiences with driver',
      category: 'Special',
      priority: 'medium' as const,
    },
    {
      href: '/request-quote',
      title: 'Request Custom Free Quote',
      description: 'Get personalized free pricing for your travel needs',
      category: 'Quote',
      priority: 'high' as const,
    },
  ],
  blog: [
    {
      href: '/tour-packages',
      title: 'Tour Packages',
      description: 'Turn inspiration into action with our tour packages',
      category: 'Tours',
      priority: 'high' as const,
    },
    {
      href: '/special-tours',
      title: 'Special Experiences',
      description: 'Discover unique experiences mentioned in our guides',
      category: 'Special',
      priority: 'medium' as const,
    },
    {
      href: '/car-rentals',
      title: 'Transportation',
      description: 'Reliable transport for your planned itineraries',
      category: 'Transport',
      priority: 'medium' as const,
    },
  ],
  specialTours: [
    {
      href: '/special-tours/wellness',
      title: 'Wellness Programs',
      description: 'Ayurveda, meditation, and spa experiences',
      category: 'Wellness',
      priority: 'high' as const,
    },
    {
      href: '/tour-packages',
      title: 'Complete Tour Packages',
      description: 'Multi-day packages including special experiences',
      category: 'Tours',
      priority: 'high' as const,
    },
    {
      href: '/car-rentals',
      title: 'Private Transportation',
      description: 'Comfortable transport for special experiences',
      category: 'Transport',
      priority: 'medium' as const,
    },
  ],
};

export default function InternalLinks({
  currentPage,
  links,
  title = 'Related Services',
  className = '',
  showIcon = true,
  variant = 'card',
}: InternalLinksProps) {
  // Get relevant links based on current page or use provided links
  const relevantLinks = links || linkStrategies[currentPage as keyof typeof linkStrategies] || [];

  if (relevantLinks.length === 0) return null;

  const renderCardVariant = () => (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 ${className}`}>
      {relevantLinks.map((link, index) => (
        <Link
          key={link.href}
          href={link.href}
          className="group bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all duration-300 hover:border-blue-500"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              {link.category && (
                <span className="inline-block px-2 py-1 text-xs font-medium text-blue-600 bg-blue-50 rounded-full mb-2">
                  {link.category}
                </span>
              )}
              <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                {link.title}
              </h3>
              {link.description && (
                <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                  {link.description}
                </p>
              )}
            </div>
            {showIcon && (
              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all ml-2 mt-1" />
            )}
          </div>
        </Link>
      ))}
    </div>
  );

  const renderListVariant = () => (
    <div className={`space-y-3 ${className}`}>
      {relevantLinks.map((link, index) => (
        <Link
          key={link.href}
          href={link.href}
          className="group flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <div>
            <h3 className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
              {link.title}
            </h3>
            {link.description && (
              <p className="text-sm text-gray-600 mt-1">{link.description}</p>
            )}
          </div>
          {showIcon && (
            <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors" />
          )}
        </Link>
      ))}
    </div>
  );

  const renderInlineVariant = () => (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {relevantLinks.map((link, index) => (
        <Link
          key={link.href}
          href={link.href}
          className="inline-flex items-center px-3 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-full hover:bg-blue-100 transition-colors"
        >
          {link.title}
          {showIcon && <ArrowRight className="w-3 h-3 ml-1" />}
        </Link>
      ))}
    </div>
  );

  return (
    <section className="mt-8">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">{title}</h2>
      {variant === 'card' && renderCardVariant()}
      {variant === 'list' && renderListVariant()}
      {variant === 'inline' && renderInlineVariant()}
    </section>
  );
}

// Specialized internal linking components
export function RelatedTours({ 
  currentTour, 
  category,
  className = '' 
}: { 
  currentTour?: string; 
  category?: string;
  className?: string;
}) {
  const relatedLinks: LinkItem[] = [
    {
      href: '/tour/cultural-triangle-tour',
      title: 'Cultural Triangle Adventure',
      description: 'Explore ancient kingdoms and UNESCO World Heritage sites',
      category: 'Cultural',
      priority: 'high',
    },
    {
      href: '/tour/hill-country-adventure',
      title: 'Hill Country Experience',
      description: 'Tea plantations, cool climate, and scenic railways',
      category: 'Nature',
      priority: 'high',
    },
    {
      href: '/tour/southern-coast-explorer',
      title: 'Southern Coast Explorer',
      description: 'Beautiful beaches, wildlife, and coastal culture',
      category: 'Beach',
      priority: 'high',
    },
  ].filter(tour => tour.title !== currentTour);

  return (
    <InternalLinks
      currentPage="tours"
      links={relatedLinks}
      title="Similar Tours You Might Like"
      className={className}
      variant="card"
    />
  );
}

export function RelatedBlogs({ 
  currentPost, 
  tags = [],
  className = '' 
}: { 
  currentPost?: string; 
  tags?: string[];
  className?: string;
}) {
  const blogLinks: LinkItem[] = [
    {
      href: '/blog/best-places-to-visit-in-sri-lanka',
      title: 'Best Places to Visit in Sri Lanka',
      description: 'Complete guide to top destinations and attractions',
      category: 'Travel Guide',
      priority: 'high',
    },
    {
      href: '/blog/sri-lanka-travel-guide',
      title: 'Complete Sri Lanka Travel Guide',
      description: 'Everything you need to know for your Sri Lankan adventure',
      category: 'Guide',
      priority: 'high',
    },
    {
      href: '/blog/cultural-experiences-sri-lanka',
      title: 'Cultural Experiences in Sri Lanka',
      description: 'Immerse yourself in rich local traditions and heritage',
      category: 'Culture',
      priority: 'medium',
    },
  ].filter(post => post.title !== currentPost);

  return (
    <InternalLinks
      currentPage="blog"
      links={blogLinks}
      title="Related Articles"
      className={className}
      variant="list"
    />
  );
}

export function CallToActionLinks({ 
  context = 'general',
  className = '' 
}: { 
  context?: 'tour' | 'blog' | 'general';
  className?: string;
}) {
  const ctaLinks: LinkItem[] = context === 'tour' 
    ? [
        {
          href: '/request-quote',
          title: 'Get Custom Free Quote',
          description: 'Personalized pricing for your perfect trip',
          priority: 'high',
        },
        {
          href: '/contact',
          title: 'Speak to Expert',
          description: 'Get professional travel advice',
          priority: 'high',
        },
      ]
    : [
        {
          href: '/tour-packages',
          title: 'Browse All Tours',
          description: 'Discover our complete range of tour packages',
          priority: 'high',
        },
        {
          href: '/request-quote',
          title: 'Plan Your Trip',
          description: 'Get started with a personalized free quote',
          priority: 'high',
        },
      ];

  return (
    <InternalLinks
      currentPage="cta"
      links={ctaLinks}
      title="Ready to Start Your Journey?"
      className={`bg-blue-50 p-6 rounded-lg ${className}`}
      variant="card"
    />
  );
}

// Contextual navigation component
export function ContextualNavigation({ 
  breadcrumbs,
  relatedPages = [],
  className = '' 
}: {
  breadcrumbs?: Array<{name: string; href: string}>;
  relatedPages?: LinkItem[];
  className?: string;
}) {
  return (
    <nav className={`space-y-4 ${className}`}>
      {breadcrumbs && breadcrumbs.length > 0 && (
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          {breadcrumbs.map((crumb, index) => (
            <div key={crumb.href} className="flex items-center">
              {index > 0 && <span className="mx-2">/</span>}
              <Link 
                href={crumb.href} 
                className="hover:text-blue-600 transition-colors"
              >
                {crumb.name}
              </Link>
            </div>
          ))}
        </div>
      )}
      
      {relatedPages.length > 0 && (
        <InternalLinks
          currentPage="contextual"
          links={relatedPages}
          title="Explore More"
          variant="inline"
        />
      )}
    </nav>
  );
}