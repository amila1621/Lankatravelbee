import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { trackPageView } from '@/utils/gtm';

const PageViewTracker = () => {
  const location = useLocation();
  
  useEffect(() => {
    // Track page view on route change
    const pageTitle = document.title || 'Lanka Travel Bee';
    trackPageView(location.pathname, pageTitle);
  }, [location]);
  
  return null; // This component doesn't render anything
};

export default PageViewTracker;
