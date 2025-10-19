'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, Home } from 'lucide-react';
import { generateBreadcrumbSchema } from '@/utils/structuredData';

interface BreadcrumbItem {
  name: string;
  href: string;
}

interface BreadcrumbsProps {
  customBreadcrumbs?: BreadcrumbItem[];
  showHome?: boolean;
  className?: string;
}

export default function Breadcrumbs({ 
  customBreadcrumbs, 
  showHome = true, 
  className = '' 
}: BreadcrumbsProps) {
  const pathname = usePathname();

  // Generate breadcrumbs from pathname if custom ones aren't provided
  const generateBreadcrumbs = (): BreadcrumbItem[] => {
    if (customBreadcrumbs) {
      return showHome ? [{ name: 'Home', href: '/' }, ...customBreadcrumbs] : customBreadcrumbs;
    }

    const pathSegments = pathname.split('/').filter(segment => segment !== '');
    const breadcrumbs: BreadcrumbItem[] = [];

    if (showHome) {
      breadcrumbs.push({ name: 'Home', href: '/' });
    }

    let currentPath = '';
    
    pathSegments.forEach((segment, index) => {
      currentPath += `/${segment}`;
      
      // Convert segment to readable name
      let name = segment.replace(/-/g, ' ');
      name = name.charAt(0).toUpperCase() + name.slice(1);
      
      // Handle special cases
      switch (segment) {
        case 'tour-packages':
          name = 'Tour Packages';
          break;
        case 'car-rentals':
          name = 'Car Rentals';
          break;
        case 'special-tours':
          name = 'Special Tours';
          break;
        case 'request-quote':
          name = 'Request Free Quote';
          break;
        case 'thank-you':
          name = 'Thank You';
          break;
        default:
          // Handle dynamic routes
          if (segment.includes('[') && segment.includes(']')) {
            name = 'Details';
          }
      }

      breadcrumbs.push({
        name,
        href: currentPath,
      });
    });

    return breadcrumbs;
  };

  const breadcrumbItems = generateBreadcrumbs();

  // Don't show breadcrumbs on homepage
  if (pathname === '/' && !customBreadcrumbs) {
    return null;
  }

  // Generate structured data for breadcrumbs
  const breadcrumbSchemaData = breadcrumbItems.map(item => ({
    name: item.name,
    url: `https://lankatravelbee.com${item.href}`,
  }));

  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbSchemaData);

  return (
    <>
      {/* JSON-LD Structured Data for Breadcrumbs */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbSchema }}
      />
      
      {/* Breadcrumb Navigation */}
      <nav 
        aria-label="Breadcrumb" 
        className={`${className}`}
      >
        <ol className="flex items-center space-x-2 text-sm text-gray-600">
          {breadcrumbItems.map((item, index) => {
            const isLast = index === breadcrumbItems.length - 1;
            
            return (
              <li key={item.href} className="flex items-center">
                {index > 0 && (
                  <ChevronRight className="w-4 h-4 mx-2 text-gray-400" />
                )}
                
                {isLast ? (
                  <span 
                    className="text-gray-900 font-medium"
                    aria-current="page"
                  >
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className="hover:text-blue-600 transition-colors duration-200 flex items-center"
                  >
                    {index === 0 && showHome && (
                      <Home className="w-4 h-4 mr-1" />
                    )}
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}

// Specialized breadcrumb components for specific pages
export function TourPackageBreadcrumbs({ 
  packageType, 
  tourName 
}: { 
  packageType?: string; 
  tourName?: string; 
}) {
  const breadcrumbs: BreadcrumbItem[] = [
    { name: 'Tour Packages', href: '/tour-packages' },
  ];

  if (packageType) {
    const packageNames: Record<string, string> = {
      economy: 'Economy Tours',
      value: 'Value Tours',
      luxury: 'Luxury Tours',
      special: 'Special Tours',
    };
    
    breadcrumbs.push({
      name: packageNames[packageType] || packageType,
      href: `/tour-packages/${packageType}`,
    });
  }

  if (tourName) {
    breadcrumbs.push({
      name: tourName,
      href: '#',
    });
  }

  return <Breadcrumbs customBreadcrumbs={breadcrumbs} />;
}

export function BlogBreadcrumbs({ postTitle }: { postTitle?: string }) {
  const breadcrumbs: BreadcrumbItem[] = [
    { name: 'Blog', href: '/blog' },
  ];

  if (postTitle) {
    breadcrumbs.push({
      name: postTitle,
      href: '#',
    });
  }

  return <Breadcrumbs customBreadcrumbs={breadcrumbs} />;
}

export function CarRentalBreadcrumbs({ categoryName }: { categoryName?: string }) {
  const breadcrumbs: BreadcrumbItem[] = [
    { name: 'Car Rentals', href: '/car-rentals' },
  ];

  if (categoryName) {
    breadcrumbs.push({
      name: categoryName,
      href: '#',
    });
  }

  return <Breadcrumbs customBreadcrumbs={breadcrumbs} />;
}

export function SpecialToursBreadcrumbs({ 
  tourType, 
  tourName 
}: { 
  tourType?: string; 
  tourName?: string; 
}) {
  const breadcrumbs: BreadcrumbItem[] = [
    { name: 'Special Tours', href: '/special-tours' },
  ];

  if (tourType) {
    const typeNames: Record<string, string> = {
      wellness: 'Wellness Programs',
      'food-tour': 'Food Tours',
      'cultural-experience': 'Cultural Experiences',
      'podi-ride': 'Podi Ride Adventures',
    };
    
    breadcrumbs.push({
      name: typeNames[tourType] || tourType,
      href: `/special-tours/${tourType}`,
    });
  }

  if (tourName) {
    breadcrumbs.push({
      name: tourName,
      href: '#',
    });
  }

  return <Breadcrumbs customBreadcrumbs={breadcrumbs} />;
}