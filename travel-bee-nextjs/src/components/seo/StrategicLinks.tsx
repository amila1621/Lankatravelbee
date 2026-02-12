'use client';

import Link from 'next/link';
import { ChevronRight, MapPin, Car, Calendar, Star, Users } from 'lucide-react';

interface StrategicLinksProps {
  currentPage?: 'tour' | 'blog' | 'car-rental' | 'home';
  tourCategory?: string;
  exclude?: string[]; // URLs to exclude from suggestions
}

interface LinkItem {
  href: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  keywords: string[];
}

export default function StrategicLinks({ 
  currentPage = 'home', 
  tourCategory,
  exclude = []
}: StrategicLinksProps) {
  
  const allLinks: LinkItem[] = [
    {
      href: '/tour-packages',
      title: 'Tour Packages',
      description: 'Discover our curated Sri Lanka tour packages for every budget',
      icon: <MapPin className="w-5 h-5" />,
      keywords: ['tours', 'packages', 'sri lanka']
    },
    {
      href: '/tour-packages/luxury',
      title: 'Luxury Tours',
      description: 'Experience premium Sri Lanka with our luxury tour packages',
      icon: <Star className="w-5 h-5" />,
      keywords: ['luxury', 'premium', 'exclusive']
    },
    {
      href: '/tour-packages/value',
      title: 'Value Tours',
      description: 'Budget-friendly Sri Lanka tours without compromising quality',
      icon: <Calendar className="w-5 h-5" />,
      keywords: ['budget', 'value', 'affordable']
    },
    {
      href: '/car-rentals',
      title: 'Car Rentals',
      description: 'Professional drivers and comfortable vehicles for your journey',
      icon: <Car className="w-5 h-5" />,
      keywords: ['transport', 'vehicles', 'drivers']
    },
    {
      href: '/special-tours/wellness',
      title: 'Wellness Tours',
      description: 'Rejuvenating wellness and spa experiences in Sri Lanka',
      icon: <Users className="w-5 h-5" />,
      keywords: ['wellness', 'spa', 'relaxation']
    },
    {
      href: '/blog',
      title: 'Travel Blog',
      description: 'Expert insights and travel tips for your Sri Lanka adventure',
      icon: <Star className="w-5 h-5" />,
      keywords: ['blog', 'tips', 'guides']
    },
    {
      href: '/request-quote',
      title: 'Request Quote',
      description: 'Get personalized quotes for your Sri Lanka travel plans',
      icon: <ChevronRight className="w-5 h-5" />,
      keywords: ['quote', 'planning', 'custom']
    },
    {
      href: '/contact',
      title: 'Contact Us',
      description: 'Speak with our travel experts to plan your perfect trip',
      icon: <Users className="w-5 h-5" />,
      keywords: ['contact', 'support', 'help']
    }
  ];

  // Filter links based on current page and exclusions
  const getRelevantLinks = (): LinkItem[] => {
    const filtered = allLinks.filter(link => !exclude.includes(link.href));

    switch (currentPage) {
      case 'tour':
        // For tour pages, prioritize car rentals, other tour categories, and booking
        return filtered
          .filter(link => 
            link.href.includes('car-rental') || 
            link.href.includes('request-quote') ||
            link.href.includes('contact') ||
            (link.href.includes('tour-packages') && !link.href.includes(tourCategory || ''))
          )
          .slice(0, 4);
      
      case 'blog':
        // For blog pages, prioritize tours and related content
        return filtered
          .filter(link => 
            link.href.includes('tour-packages') ||
            link.href.includes('car-rentals') ||
            link.href.includes('request-quote')
          )
          .slice(0, 4);
      
      case 'car-rental':
        // For car rental pages, prioritize tour packages and booking
        return filtered
          .filter(link => 
            link.href.includes('tour-packages') ||
            link.href.includes('request-quote') ||
            link.href.includes('contact')
          )
          .slice(0, 4);
      
      default:
        // For home page, show diverse options
        return filtered.slice(0, 6);
    }
  };

  const relevantLinks = getRelevantLinks();

  if (relevantLinks.length === 0) {
    return null;
  }

  return (
    <section className="bg-gray-50 py-12 mt-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
            Explore More Sri Lanka Travel Options
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover everything Lanka Travel Bee has to offer for your perfect Sri Lankan adventure
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {relevantLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 group-hover:bg-blue-200 transition-colors">
                    {link.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition-colors mb-2">
                      {link.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                      {link.description}
                    </p>
                    <div className="flex items-center text-blue-600 text-sm font-medium">
                      <span>Learn More</span>
                      <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Call-to-Action Banner */}
        <div className="mt-12 bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-4">
            Ready to Plan Your Sri Lanka Adventure?
          </h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Let our travel experts create a personalized itinerary that matches your interests, budget, and travel dates.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/request-quote"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Get Free Quote
            </Link>
            <Link
              href="/contact"
              className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
            >
              Speak to Expert
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// Specialized components for specific pages
export function TourPageLinks({ 
  tourCategory,
  exclude = []
}: {
  tourCategory?: string;
  exclude?: string[];
}) {
  return (
    <StrategicLinks 
      currentPage="tour" 
      tourCategory={tourCategory}
      exclude={exclude}
    />
  );
}

export function BlogPageLinks({ 
  exclude = []
}: {
  exclude?: string[];
}) {
  return (
    <StrategicLinks 
      currentPage="blog"
      exclude={exclude}
    />
  );
}

export function CarRentalPageLinks({ 
  exclude = []
}: {
  exclude?: string[];
}) {
  return (
    <StrategicLinks 
      currentPage="car-rental"
      exclude={exclude}
    />
  );
}