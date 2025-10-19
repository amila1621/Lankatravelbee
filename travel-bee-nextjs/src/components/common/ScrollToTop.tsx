'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Component that scrolls to the top of the page when the route changes
 */
const ScrollToTop = () => {
  const pathname = usePathname();

  useEffect(() => {
    // Scroll to top when pathname changes
    if (typeof window !== 'undefined') {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'auto' // Use 'auto' for instant scrolling which is more reliable
      });
    }
  }, [pathname]);

  return null; // This component doesn't render anything
};

export default ScrollToTop;
