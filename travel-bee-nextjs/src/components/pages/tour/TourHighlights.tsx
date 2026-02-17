'use client';
import React from 'react';
import { motion } from 'framer-motion';

interface Highlight {
  icon: string;
  text: string;
}

interface TourHighlightsProps {
  highlights?: Highlight[];
}

const defaultHighlights: Highlight[] = [
  { icon: '🏛️', text: 'Ancient Temples' },
  { icon: '🦁', text: 'Wildlife Safari' },
  { icon: '🏖️', text: 'Beach Relaxation' },
  { icon: '🍛', text: 'Local Cuisine' },
  { icon: '🚗', text: 'Private Transport' },
  { icon: '👨‍✈️', text: 'Expert Guide' },
];

const TourHighlights: React.FC<TourHighlightsProps> = ({ highlights = defaultHighlights }) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const item = {
    hidden: { opacity: 0, scale: 0.8 },
    show: { 
      opacity: 1, 
      scale: 1,
      transition: {
        type: 'spring',
        damping: 15
      }
    }
  };

  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-4">
        <h3 className="text-xl md:text-2xl font-bold text-gray-900">
          <span className="text-2xl mr-2">🌟</span>
          Tour Highlights
        </h3>
      </div>
      
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4"
      >
        {highlights.map((highlight, index) => (
          <motion.div
            key={index}
            variants={item}
            whileHover={{ 
              scale: 1.05,
              boxShadow: '0 8px 20px rgba(91, 142, 45, 0.15)',
              transition: { duration: 0.2 }
            }}
            className="flex items-center gap-3 p-4 bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-sm border border-gray-100 cursor-pointer"
          >
            <div className="text-2xl flex-shrink-0">
              {highlight.icon}
            </div>
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <svg 
                className="w-4 h-4 text-primary flex-shrink-0" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="3"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-sm md:text-base font-medium text-gray-800 truncate">
                {highlight.text}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default TourHighlights;
