'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { getCategory, getBadgeColor, getPriceLevel, getDuration, getImageUrl } from '@/utils/tourHelpers';

const LazyImage = ({ src, alt, className, fallback }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [error, setError] = useState(false);
  const imgRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleLoad = () => {
    setIsLoaded(true);
  };

  const handleError = () => {
    setError(true);
    setIsLoaded(true);
  };

  return (
    <div ref={imgRef} className={`${className} bg-gray-200 animate-pulse`}>
      {isInView && (
        <img
          src={error ? fallback : src}
          alt={alt}
          className={`${className} transition-all duration-500 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={handleLoad}
          onError={handleError}
          loading="lazy"
        />
      )}
    </div>
  );
};

const OptimizedTourCard = ({ tour, index = 0 }) => {
  if (!tour) return null;
  
  const category = getCategory(tour.title);
  const badgeColor = getBadgeColor(category);
  const priceLevel = getPriceLevel(tour.title);
  const duration = getDuration(tour.title, tour.duration || 'Tour');
  
  // Handle different image path formats from the API
  let imageUrl = tour.image || '';
  if (imageUrl && !imageUrl.startsWith('http')) {
    imageUrl = `/static/uploads/${imageUrl}`;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-lg overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
    >
      <div className="relative h-60 overflow-hidden">
        <LazyImage
          src={imageUrl}
          alt={tour.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          fallback="/images/default_tour_image.jpg"
        />
        <div className={`absolute top-4 right-4 py-1 px-3 rounded-full text-sm font-semibold shadow-md ${badgeColor}`}>
          {duration}
        </div>
        <div className="absolute top-4 left-4 py-1 px-3 rounded-full text-sm font-semibold shadow-md bg-white text-gray-800">
          {category}
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2 min-h-[3.5rem]">{tour.title}</h3>
        
        <div className="flex items-center mb-3">
          <div className="text-yellow-500 mr-1">
            {Array(priceLevel).fill().map((_, i) => (
              <span key={i} className="text-lg">$</span>
            ))}
            <span className="text-gray-300">
              {Array(3 - priceLevel).fill().map((_, i) => (
                <span key={i} className="text-lg">$</span>
              ))}
            </span>
          </div>
          <span className="ml-2 px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
            {priceLevel === 3 ? 'Premium' : priceLevel === 2 ? 'Standard' : 'Budget'}
          </span>
        </div>
        
        <p className="text-gray-600 mb-4 line-clamp-2 min-h-[3rem]">
          {tour.description && tour.description.replace(/<\/?[^>]+(>|$)/g, "") || 'Explore the beauty of Sri Lanka with this amazing tour package.'}
        </p>
        
        <div className="flex justify-between items-center">
          <Link 
            href={`/tour/${tour.slug}`}
            className="text-lime-600 font-medium hover:text-lime-800 transition-colors flex items-center group"
          >
            View Details
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
          <div className="flex items-center text-gray-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="text-sm">Sri Lanka</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default OptimizedTourCard;
