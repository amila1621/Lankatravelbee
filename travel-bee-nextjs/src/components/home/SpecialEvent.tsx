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
                        <span className="text-sm font-medium mr-2">Book Now</span>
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
    {
      id: 1,
      title: "Authentic Food Tour",
      subtitle: "Experience the taste of Sri Lanka",
      imageUrl: "/public/images/food-tour.jpg",
      linkUrl: "/special-tours/food-tour",  // Fixed path
      accentColor: "lime",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      id: 2,
      title: "Wellness Program",
      subtitle: "Rejuvenate mind, body & soul",
      imageUrl: "/public/images/wellness.jpg",
      linkUrl: "/special-tours/wellness",  // Fixed path
      accentColor: "teal",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      )
    },
    {
      id: 3,
      title: "Podi Ride",
      subtitle: "Backpacker-friendly bus transport",
      imageUrl: "/public/images/podi-ride.jpg",
      linkUrl: "/special-tours/podi-ride",  // Fixed path
      accentColor: "amber",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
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
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 tracking-tight">
              Special Programs
            </h2>
            <p className="text-gray-600 font-light">Unique experiences for our guests</p>
          </div>
          {/* <Link 
            href="/special-events" 
            className="text-lime-600 font-medium hover:text-lime-700 flex items-center transition-colors"
          >
            View All
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link> */}
        </div>
        
        {/* Mobile slider view (shows one and part of next) */}
        <div className="block sm:hidden">
          <div 
            ref={scrollContainerRef}
            className="flex overflow-x-auto scrollbar-hide pb-8 -mx-6 pl-6 "
            style={{ 
              scrollSnapType: 'x mandatory',
              WebkitOverflowScrolling: 'touch'
            }}
            onScroll={handleScroll}
          >
            {events.map(event => (
              <div key={event.id} style={{ scrollSnapAlign: 'start' }}>
                <EventCard 
                  title={event.title}
                  subtitle={event.subtitle}
                  imageUrl={event.imageUrl}
                  linkUrl={event.linkUrl}
                  icon={event.icon}
                  accentColor={event.accentColor}
                />
              </div>
            ))}
          </div>
          
          {/* Pagination dots */}
          <div className="flex justify-center mt-4">
            {events.map((_, index) => (
              <div 
                key={index}
                className={`w-2.5 h-2.5 rounded-full mx-1.5 transition-colors ${index === activeIndex ? 'bg-lime-600' : 'bg-gray-300'}`}
              ></div>
            ))}
          </div>
        </div>
        
        {/* Desktop grid view */}
        <div className="hidden sm:grid sm:grid-cols-3 gap-5">
          {events.map(event => (
            <EventCard 
              key={event.id}
              title={event.title}
              subtitle={event.subtitle}
              imageUrl={event.imageUrl}
              linkUrl={event.linkUrl}
              icon={event.icon}
              accentColor={event.accentColor}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SpecialEventSlider;