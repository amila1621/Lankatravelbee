'use client';
import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

// Compact individual banner component with enhanced typography
const EventCard = ({ title, subtitle, imageUrl, linkUrl, icon, accentColor = 'lime' }) => {
  const [isMobile, setIsMobile] = useState(false);

  // Map of color classes for different accent colors
  const colorClasses = {
    lime: 'bg-lime-500',
    amber: 'bg-amber-500',
    blue: 'bg-blue-500',
    teal: 'bg-teal-500'
  };

  const bgColor = colorClasses[accentColor] || colorClasses.lime;

  // Handle responsive sizing on client-side only
  useEffect(() => {
    const checkScreenSize = () => {
      if (typeof window !== 'undefined') {
        setIsMobile(window.innerWidth < 640);
      }
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  return (
    <motion.div
        whileTap={{ scale: 0.97 }}
        className={`relative rounded-2xl overflow-hidden shadow-md ${
            isMobile ? 'w-[280px] h-[180px] flex-shrink-0 mr-5 ml-5' : 'w-full h-[220px]'
        } ${bgColor}`}
    >
        <Link href={linkUrl} className="block h-full">
            <div className="absolute inset-0 p-6 flex flex-col justify-between text-white">
                <div>
                    <span className="text-xs uppercase tracking-wider font-medium bg-white/20 px-2 py-1 rounded-full inline-block mb-3">
                        SPECIAL PROGRAM
                    </span>
                    
                    <h3 className="text-2xl font-bold leading-tight tracking-tight mb-1">
                        {title}
                    </h3>
                    
                    {subtitle && (
                        <p className="text-sm text-white/90 leading-tight max-w-[90%]">
                            {subtitle}
                        </p>
                    )}
                </div>
                
                <div className="flex items-center">
                    <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 flex items-center">
                        <span className="text-sm font-medium mr-2">Request a Free Quote</span>
                        <svg 
                            xmlns="http://www.w3.org/2000/svg" 
                            className="h-4 w-4"
                            fill="none" 
                            viewBox="0 0 24 24" 
                            stroke="currentColor"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </div>
                </div>
                
                {/* Circle icon on the right side */}
                <div className="absolute top-1/2 right-6 transform -translate-y-1/2 bg-white/20 p-3 rounded-full">
                    {icon}
                </div>
            </div>
        </Link>
    </motion.div>
);
};

// Horizontal slider container for events
const SpecialEventSlider = () => {
  const scrollContainerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  
  // Event data for your specific events
  const events = [
    // Commented out temporarily - no content available yet
    // {
    //   id: 1,
    //   title: "Authentic Food Tour",
    //   subtitle: "Experience the taste of Sri Lanka",
    //   imageUrl: "/public/images/food-tour.jpg",
    //   linkUrl: "/special-tours/food-tour",
    //   accentColor: "lime",
    //   icon: (
    //     <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    //       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    //     </svg>
    //   )
    // },
    // {
    //   id: 2,
    //   title: "Wellness Program",
    //   subtitle: "Rejuvenate mind, body & soul",
    //   imageUrl: "/public/images/wellness.jpg",
    //   linkUrl: "/special-tours/wellness",
    //   accentColor: "teal",
    //   icon: (
    //     <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    //       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    //     </svg>
    //   )
    // },
    {
      id: 1,
      title: "Podi Ride",
      subtitle: "Perfect for backpackers and budget-conscious explorers",
      imageUrl: "/public/images/podi-ride.jpg",
      linkUrl: "/special-tours/podi-ride",
      accentColor: "amber",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
        </svg>
      )
    }
  ];

  // Handle scroll events to update active index for pagination dots
  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const scrollPos = scrollContainerRef.current.scrollLeft;
      const cardWidth = 285; // card width + margin
      const newIndex = Math.round(scrollPos / cardWidth);
      if (newIndex !== activeIndex) {
        setActiveIndex(newIndex);
      }
    }
  };

  return (
    <div className="py-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 tracking-tight">
            Special Program
          </h2>
          <p className="text-gray-600 font-light">Budget-friendly adventure experience</p>
        </div>
        
        {/* Full-width Podi Ride Section */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-200">
          <div className="md:flex">
            {/* Left side - Image */}
            <div className="md:w-2/5 h-64 md:h-auto relative overflow-hidden">
              <img 
                src="/images/bus-tour.jpeg" 
                alt="Podi Ride Bus Tour" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              
              {/* Badge overlay */}
              <div className="absolute top-4 left-4">
                <span className="bg-amber-500 text-white text-xs uppercase tracking-wider font-medium px-3 py-2 rounded-full">
                  BUDGET-FRIENDLY TRANSPORT
                </span>
              </div>
              
              {/* Bottom text */}
              <div className="absolute bottom-4 left-4 text-white">
                <div className="text-sm font-medium">Affordable • Comfortable • Reliable</div>
              </div>
            </div>
            
            {/* Right side - Content */}
            <div className="md:w-3/5 p-8">
              <div className="mb-6">
                <h3 className="text-4xl font-bold text-gray-900 mb-3">Podi Ride</h3>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Perfect for backpackers and budget-conscious explorers
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6">
                {/* Pickup Locations */}
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                  <h4 className="font-semibold text-sm mb-3 flex items-center text-gray-700">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    PICKUP LOCATIONS
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div>
                      <div className="font-medium text-gray-900">BIA Airport</div>
                      <div className="text-gray-600">8:30 AM</div>
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">Spa Ceylon Negombo</div>
                      <div className="text-gray-600">9:30 AM</div>
                    </div>
                  </div>
                </div>
                
                {/* Drop-off Location */}
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                  <h4 className="font-semibold text-sm mb-3 flex items-center text-gray-700">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    DROP OFF LOCATION
                  </h4>
                  <div className="text-sm">
                    <div className="font-medium text-gray-900">Sigiriya Lion Rock</div>
                    <div className="text-gray-600">12:30 PM</div>
                    <div className="text-gray-500 mt-1">Travel time: 3 hours</div>
                  </div>
                </div>
                
                {/* Price Details */}
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                  <h4 className="font-semibold text-sm mb-3 flex items-center text-gray-700">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    PRICE DETAILS
                  </h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Adult</span>
                      <span className="font-medium text-gray-900">From 15 USD</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Child (5-12)</span>
                      <span className="font-medium text-gray-900">From 10 USD</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpecialEventSlider;