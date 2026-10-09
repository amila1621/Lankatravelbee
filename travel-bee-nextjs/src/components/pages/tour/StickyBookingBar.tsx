'use client';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

interface StickyBookingBarProps {
  tourTitle: string;
  rating?: number;
  reviewCount?: number;
  price?: number;
  onBookClick?: () => void;
}

const StickyBookingBar: React.FC<StickyBookingBarProps> = ({
  tourTitle,
  rating = 4.8,
  reviewCount = 124,
  price,
  onBookClick
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const heroHeight = 600; // Approximate hero section height
      
      if (scrollPosition > heroHeight) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed bottom-0 left-0 right-0 bg-white shadow-2xl border-t border-gray-200 z-50 lg:hidden"
        >
          <div className="px-4 py-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <div className="flex items-center">
                    <span className="text-yellow-400 text-sm">★</span>
                    <span className="text-sm font-semibold text-gray-900 ml-1">
                      {rating}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500">
                    ({reviewCount})
                  </span>
                </div>
                <h3 className="text-sm font-medium text-gray-700 truncate">
                  {tourTitle}
                </h3>
              </div>
              
              <div className="flex flex-col items-end gap-1">
                {price && (
                  <div className="text-xs text-gray-500">
                    From <span className="text-lg font-bold text-primary">${price}</span>
                  </div>
                )}
                <Link
                  href="/request-quote"
                  onClick={onBookClick}
                  className="bg-gradient-to-r from-primary to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-bold px-6 py-2.5 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg whitespace-nowrap text-sm"
                >
                  Request Quote →
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default StickyBookingBar;
