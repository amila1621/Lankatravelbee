import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Breadcrumb from '@/components/common/Breadcrumb';

export const Sitemap = () => {
  useEffect(() => {
    // Set document title
    document.title = 'Sitemap - Lanka Travel Bee';
    
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  const sitemapData = [
    {
      section: 'Main Pages',
      routes: [
        { path: '/', label: 'Home' },
        { path: '/about', label: 'About Us' },
        { path: '/services', label: 'Services' },
        { path: '/destinations', label: 'Destinations' },
        { path: '/contact', label: 'Contact Us' },
        { path: '/blog', label: 'Blog' }
      ]
    },
    {
      section: 'Tour Packages',
      routes: [
        { path: '/tour-packages', label: 'All Tour Packages' },
        { path: '/tour-packages/economy', label: 'Economy Tours' },
        { path: '/tour-packages/value', label: 'Value Tours' },
        { path: '/tour-packages/luxury', label: 'Luxury Tours' },
        { path: '/tour-packages/special', label: 'Special Tours' },
        { path: '/filtered-tours?type=honeymoon', label: 'Honeymoon Packages' },
        { path: '/filtered-tours?type=family', label: 'Family Tours' }
      ]
    },
    {
      section: 'Sri Lanka Information',
      routes: [
        { path: '/sri-lanka', label: 'About Sri Lanka' },
        { path: '/blog/category/travel-tips', label: 'Travel Tips' },
        { path: '/blog/category/destinations', label: 'Destination Guides' },
        { path: '/blog/category/culture', label: 'Culture & Traditions' }
      ]
    },
    {
      section: 'Special Experiences',
      routes: [
        { path: '/special-tours', label: 'All Special Tours' }, 
        { path: '/special-tours/wellness', label: 'Wellness Program' },
        { path: '/special-tours/podi-ride', label: 'Podi Ride' },
        { path: '/special-tours/food-tour', label: 'Food Tour' },
        { path: '/cordelia-cruises', label: 'Cordelia Cruises' }
      ]
    },
    {
      section: 'Car Rentals',
      routes: [
        { path: '/car-rentals', label: 'All Car Rentals' },
        { path: '/car-rentals?category=Car', label: 'Economy Cars' },
        { path: '/car-rentals?category=Luxury_Car', label: 'Luxury Cars' },
        { path: '/car-rentals?category=Van', label: 'Vans' },
        { path: '/car-rentals?category=Bus', label: 'Buses' },
        { path: '/car-rentals/quote', label: 'Get Car Rental Quote' }
      ]
    },
    {
      section: 'Services & Booking',
      routes: [
        { path: '/request-quote', label: 'Request a Quote' },
        { path: '/services', label: 'Our Services' }
      ]
    },
    {
      section: 'Legal & Information',
      routes: [
        { path: '/terms-and-conditions', label: 'Terms & Conditions' },
        { path: '/privacy-policy', label: 'Privacy Policy' },
        { path: '/cookie-policy', label: 'Cookie Policy' },
        { path: '/sitemap.xml', label: 'XML Sitemap', external: true }
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Sitemap - Lanka Travel Bee</title>
        <meta name="description" content="Navigate through our website with ease using our sitemap. Find all pages and services offered by Lanka Travel Bee." />
        <meta name="keywords" content="Lanka Travel Bee sitemap, Sri Lanka tours directory, travel site navigation" />
      </Helmet>

      {/* Hero Section with Breadcrumb */}
      <div className="bg-gradient-to-r from-lime-600 to-lime-500 text-white">
        <div className="container mx-auto rounded-lg px-4 py-8 md:py-12">
          <Breadcrumb 
            title="Sitemap"
            items={[
              { name: 'Home', path: '/' },
              { name: 'Sitemap', path: '/sitemap' }
            ]}
            lightMode
          />
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <p className="text-gray-600 mb-6">
              Welcome to our sitemap page. This page provides an overview of all the sections 
              and pages available on our website to help you navigate with ease.
            </p>
          </div>
          
          {sitemapData.map((section, idx) => (
            <div key={idx} className="mb-10">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b border-gray-200">
                {section.section}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {section.routes.map((route, routeIdx) => (
                  <div key={routeIdx} className="bg-white rounded-lg border border-gray-200 p-4 hover:border-lime-500 hover:shadow-md transition-all">
                    {route.external ? (
                      <a 
                        href={route.path} 
                        className="text-lime-600 hover:text-lime-700 font-medium flex items-center"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {route.label}
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    ) : (
                      <Link 
                        to={route.path} 
                        className="text-lime-600 hover:text-lime-700 font-medium"
                      >
                        {route.label}
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
          
          <div className="bg-gray-50 rounded-lg p-6 border border-gray-200 mt-8">
            <h3 className="text-xl font-bold text-gray-800 mb-2">XML Sitemap</h3>
            <p className="text-gray-600 mb-4">
              Looking for our machine-readable sitemap for search engines? It's available at:
            </p>
            <a 
              href="/sitemap.xml" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-lime-600 hover:bg-lime-700 text-white px-4 py-2 rounded-md inline-flex items-center transition-colors"
            >
              View XML Sitemap
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2" fill="none" viewBox="0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sitemap;