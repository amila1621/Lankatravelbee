'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { trackPageView } from '@/utils/gtm';

const PageViewTracker = () => {
  const pathname = usePathname();
  
  useEffect(() => {
    // Track page view on route change
    if (typeof document !== 'undefined') {
      const pageTitle = document.title || 'Lanka Travel Bee';
      trackPageView(pathname, pageTitle);
    }
  }, [pathname]);
  
  return null; // This component doesn't render anything
};

export default PageViewTracker;
