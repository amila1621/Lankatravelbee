import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Breadcrumb from '@/components/common/Breadcrumb';

const SpecialTours = () => {
  // Special tours data
  const tours = [
    {
      id: 'wellness-program',
      title: 'Wellness Program',
      description: 'Rejuvenate your mind, body, and soul with our holistic wellness experiences',
      color: 'teal',
      path: '/special-tours/wellness',
      icon: '🧘‍♀️'
      
    },
    {
      id: 'food-tour',
      title: 'Authentic Food Tour',
      description: 'Experience the taste of Sri Lanka through a guided culinary adventure',
      color: 'lime',
      path: '/special-tours/food-tour',
      icon: '🍛'
    },
    {
      id: 'podi-ride',
      title: 'Podi Ride',
      description: 'Backpacker-friendly bus transport for exploring Sri Lanka',
      color: 'amber',
      path: '/special-tours/podi-ride',
      icon: '🚌'
    }
  ];

  // Color mapping
  const colorClasses = {
    teal: {
      bg: 'bg-teal-500',
      gradientFrom: 'from-teal-600',
      gradientTo: 'to-teal-500',
      hover: 'hover:bg-teal-600',
      text: 'text-teal-600',
      hoverText: 'hover:text-teal-700',
      border: 'border-teal-300'
    },
    lime: {
      bg: 'bg-lime-500',
      gradientFrom: 'from-lime-600',
      gradientTo: 'to-lime-500',
      hover: 'hover:bg-lime-600',
      text: 'text-lime-600',
      hoverText: 'hover:text-lime-700',
      border: 'border-lime-300'
    },
    amber: {
      bg: 'bg-amber-500',
      gradientFrom: 'from-amber-600',
      gradientTo: 'to-amber-500',
      hover: 'hover:bg-amber-600',
      text: 'text-amber-600',
      hoverText: 'hover:text-amber-700',
      border: 'border-amber-300'
    }
  };

  return (
    <>
      <Helmet>
        <title>Special Tours & Programs - Lanka Travel Bee</title>
        <meta name="description" content="Discover our unique special tours and programs including wellness retreats, authentic food tours, and convenient transport services across Sri Lanka." />
        <meta name="keywords" content="Sri Lanka special tours, wellness program, food tour, backpacker transport, unique experiences, Sri Lanka travel" />
      </Helmet>
      
      {/* Hero Section with Breadcrumb */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-500 text-white">
        <div className="container mx-auto rounded-lg px-4 py-8 md:py-12">
          <Breadcrumb />
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Page Header */}
        <div className="mb-12 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Special Tours & Programs</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover our unique experiences designed to showcase the best of Sri Lanka through specialized programs and services.
          </p>
        </div>
        
        {/* Tours Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {tours.map((tour) => (
            <Link 
              to={tour.path}
              key={tour.id}
              className={`block border rounded-2xl overflow-hidden transition-transform hover:-translate-y-1 hover:shadow-lg ${colorClasses[tour.color].border}`}
            >
              <div className={`p-8 ${colorClasses[tour.color].bg} text-white`}>
                <span className="text-4xl mb-3 inline-block">{tour.icon}</span>
                <h2 className="text-2xl font-bold mb-2">{tour.title}</h2>
                <p className="opacity-90">{tour.description}</p>
              </div>
              <div className="p-6 bg-white">
                <span className={`flex items-center justify-between font-medium ${colorClasses[tour.color].text}`}>
                  Learn more
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
        
        {/* Contact section */}
        <div className="mt-16 bg-gray-50 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Need a Custom Experience?</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Looking for something different? Our team can create tailor-made experiences 
            based on your interests and preferences. Contact us to start planning.
          </p>
          <button className="bg-lime-600 text-white px-6 py-3 rounded-full font-medium hover:bg-lime-700 transition-colors">
            Contact Our Team
          </button>
        </div>
      </div>
    </>
  );
};

export default SpecialTours;  