import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet'; 
import Navbar from './navbar';
// Import GTM utility if needed for header-specific events
// import { pushEvent } from '@/utils/gtm';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const location = useLocation();

  useEffect(() => {
    // Close mobile menu when route changes
    setIsMobileMenuOpen(false);
    setActiveSubmenu(null);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Define mainMenuItems which was missing
  const mainMenuItems = [
    { 
      label: 'Home', 
      path: '/' 
    },
    { 
      label: 'Tour Packages', 
      path: '/tour-packages',
      submenu: [
        { label: 'Economy Tours', path: '/tour-packages/economy' },
        { label: 'Value Tours', path: '/tour-packages/value' },
        { label: 'Luxury Tours', path: '/tour-packages/luxury' },
        { label: 'Special Tours', path: '/special-tours' }
      ]
    },
    { 
      label: 'Car Rentals', 
      path: '/car-rentals'
    },
    { 
      label: 'Blog', 
      path: '/blog' 
    },
    { 
      label: 'About', 
      path: '/about' 
    },
    { 
      label: 'Contact', 
      path: '/contact' 
    }
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    if (!isMobileMenuOpen) {
      setActiveSubmenu(null);
    }
  };

  const toggleSubmenu = (menu) => {
    if (activeSubmenu === menu) {
      setActiveSubmenu(null);
    } else {
      setActiveSubmenu(menu);
    }
  };

  // SEO data
  const seoData = {
    title: "Sri Lanka Tour Packages & Car and Driver Hire - Lanka Travel Bee",
    description: "Discover Sri Lanka with Lanka Travel Bee! We offer personalized Sri Lanka tour packages and reliable car and driver hire services in Sri Lanka.",
    keywords: "Sri Lanka tours, Sri Lanka travel, Lanka Travel Bee, tour packages, car rental sri lanka, driver hire",
    canonicalUrl: "https://lankatravelbee.com",
    ogImage: "/public/images/lanka_travel_bee_op.png"
  };

  return (
    <>
      {/* SEO Tags */}
      <Helmet>
        <title>{seoData.title}</title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* <meta name="theme-color" content="#ffffff" /> */}
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Lanka Travel Bee" />
        <meta name="publisher" content="Lanka Travel Bee" />
        <meta name="rating" content="general" />
        <meta name="distribution" content="global" />
        <meta name="revisit-after" content="7 days" />
        <meta name="language" content="en" />
        <meta name="generator" content="React" />
        {/* <meta name="google-site-verification" content="google-site-verification-code" />
        <meta name="msvalidate.01" content="msvalidate.01-code" />
        <meta name="yandex-verification" content="yandex-verification-code" /> */}
        <meta name="apple-mobile-web-app-title" content="Lanka Travel Bee" />
        <meta name="application-name" content="Lanka Travel Bee" />
       
        

       
        <meta name="description" content={seoData.description} />
        <meta name="keywords" content={seoData.keywords} />
        <link rel="canonical" href={seoData.canonicalUrl + location.pathname} />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={seoData.canonicalUrl + location.pathname} />
        <meta property="og:title" content={seoData.title} />
        <meta property="og:description" content={seoData.description} />
        <meta property="og:image" content={seoData.ogImage} />
        
        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content={seoData.canonicalUrl + location.pathname} />
        <meta property="twitter:title" content={seoData.title} />
        <meta property="twitter:description" content={seoData.description} />
        <meta property="twitter:image" content={seoData.ogImage} />
        
        {/* Schema.org structured data */}
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "TravelAgency",
              "name": "Lanka Travel Bee",
              "url": "${seoData.canonicalUrl}",
              "logo": "${seoData.canonicalUrl}/dist/public/images/Travel_Bee_Logo.png",
              "sameAs": [
                "https://www.facebook.com/lankatravelbee",
                "https://www.instagram.com/lankatravelbee",
                "https://twitter.com/lankatravelbee"
              ],
              "description": "${seoData.description}",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Colombo",
                "addressRegion": "Western Province",
                "addressCountry": "Sri Lanka"
              },
              "telephone": "+94 77 4087 251",
              "email": "info@lankatravelbee.com"
            }
          `}
        </script>

        {/* Google Tag Manager Data Layer initialization */}
        <script>
          {`
            window.dataLayer = window.dataLayer || [];
          `}
        </script>
      
      </Helmet>

      {/* Navbar Integration */}
      <Navbar />
      
     
    
    </>
  );
};

export default Header;