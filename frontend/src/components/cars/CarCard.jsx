import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Info } from 'lucide-react';
import CarFeatures from './CarFeatures';

const CarCard = ({ 
  title, 
  subtitle, 
  imageUrl, 
  linkUrl, 
  details,
  seats,
  transmission,
  features,  // Add this prop
  price_per_day 
}) => {
  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      className="bg-white rounded-xl overflow-hidden hover:shadow-lg transition-shadow ml-5"
      style={{
        width: window.innerWidth < 640 ? '280px' : 'auto',
        flexShrink: window.innerWidth < 640 ? 0 : 1,
        marginRight: window.innerWidth < 640 ? '10px' : '0'
      }}
    >
      {/* Car Image */}
      <div 
        className="h-48 w-full bg-cover bg-center"
        style={{ backgroundImage: `url(${imageUrl})` }}
      />

     
      <div className="p-4">
        {/* Title */}
        <h3 className="text-lg font-bold text-gray-800 mb-2">{title}</h3>

        {/* Price */}
        <div className=" mb-3">
          <span className="text-2xl font-bold text-lime-600">${price_per_day}</span>
          <span className="text-gray-500 ml-1">/day</span>
        </div>

        {/* Features */}
        <div className="flex flex-col gap-2 mb-4">
          <div className="text-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
            </svg>
            <span className="text-sm">{seats} Seats</span>
          </div>
          <CarFeatures features={features} />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between space-x-2">
          <button 
            className="flex-1 bg-lime-600 text-white py-2 rounded-lg font-medium hover:bg-lime-700 transition-colors"
            onClick={() => window.location.href = `/request-quote?vehicle=${linkUrl}`}  // Fixed path
          >
            Request a Quote
          </button>
          
          <div className="group relative">
            <Info 
              className="h-6 w-6 text-lime-600 hover:text-lime-800 cursor-pointer"
              onClick={() => window.location.href = linkUrl}
            />
            <span className="absolute -top-8 right-0 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              View Details
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CarCard;