// src/App.jsx
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import ScrollToTop from './components/common/ScrollToTop';
import { trackPageView } from './utils/gtm';

// Page View Tracker component
const PageViewTracker = () => {
  const location = useLocation();
  
  useEffect(() => {
    // Track page view on route change
    const pageTitle = document.title;
    trackPageView(location.pathname, pageTitle);
  }, [location]);
  
  return null;
};

function App() {
  return (
    <Router>
      <ScrollToTop /> {/* This component will handle scrolling to top on route changes */}
      <PageViewTracker />
      {/* Header/Navbar components here */}
      <Routes>
        {/* Your route components here */}
      </Routes>
      {/* Footer components here */}
    </Router>
  );
}

export default App;