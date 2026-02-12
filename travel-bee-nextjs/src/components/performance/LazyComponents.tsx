/**
 * Lazy-loaded components for performance optimization
 * These components are loaded only when needed to reduce initial bundle size
 */

import dynamic from 'next/dynamic';
import { ComponentType, useEffect, useState } from 'react';

// Loading component for better UX
const LoadingSpinner = () => (
  <div className="flex items-center justify-center py-12">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    <span className="ml-3 text-gray-600">Loading...</span>
  </div>
);

// Lazy load heavy components that are below the fold
export const LazyCarRentalShowcase = dynamic(
  () => import('@/components/home/CarRentalShowcase'),
  {
    loading: LoadingSpinner,
    ssr: false, // Not critical for initial paint
  }
);

export const LazyTestimonials = dynamic(
  () => import('@/components/home/Testimonials'),
  {
    loading: LoadingSpinner,
    ssr: false,
  }
);

export const LazyDestinationHighlights = dynamic(
  () => import('@/components/home/DestinationHighlights'),
  {
    loading: LoadingSpinner,
    ssr: false,
  }
);

export const LazySpecialEvent = dynamic(
  () => import('@/components/home/SpecialEvent'),
  {
    loading: LoadingSpinner,
    ssr: false,
  }
);

export const LazyQuoteRequestForm = dynamic(
  () => import('@/components/forms/QuoteRequestForm'),
  {
    loading: LoadingSpinner,
    ssr: false,
  }
);

export const LazyStrategicLinks = dynamic(
  () => import('@/components/seo/StrategicLinks'),
  {
    loading: LoadingSpinner,
    ssr: false,
  }
);

export const LazyTourPackages = dynamic(
  () => import('@/components/pages/tour-packages/economy'),
  {
    loading: LoadingSpinner,
    ssr: false,
  }
);

// Critical components that should NOT be lazy loaded
export const CriticalHero = dynamic(
  () => import('@/components/home/Hero'),
  {
    ssr: true, // Critical for above-fold content
  }
);

export const CriticalFeaturedTours = dynamic(
  () => import('@/components/home/FeaturedTours'),
  {
    ssr: true, // Important for SEO and initial content
  }
);

// Lazy load admin/dashboard components (heavy)
export const LazyAdminDashboard = dynamic(
  () => import('@/components/admin/Dashboard').catch(() => ({
    default: () => <div>Admin component not available</div>
  })),
  {
    loading: LoadingSpinner,
    ssr: false,
  }
);

// Create a higher-order component for intersection observer lazy loading
export function withIntersectionObserver<P extends object>(
  Component: ComponentType<P>,
  options: IntersectionObserverInit = { threshold: 0.1 }
) {
  return function IntersectionObserverComponent(props: P) {
    const [isVisible, setIsVisible] = useState(false);
    const [ref, setRef] = useState<Element | null>(null);

    useEffect(() => {
      if (!ref) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(ref);
          }
        },
        options
      );

      observer.observe(ref);

      return () => {
        if (ref) observer.unobserve(ref);
      };
    }, [ref]);

    return (
      <div ref={setRef}>
        {isVisible ? <Component {...props} /> : <LoadingSpinner />}
      </div>
    );
  };
}

// Lazy load with intersection observer for better performance
export const LazyCarRentalWithObserver = withIntersectionObserver(
  dynamic(() => import('@/components/home/CarRentalShowcase'), { ssr: false })
);

export const LazyTestimonialsWithObserver = withIntersectionObserver(
  dynamic(() => import('@/components/home/Testimonials'), { ssr: false })
);