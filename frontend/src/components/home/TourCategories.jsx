import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TourService } from '@/services/tour';
import { motion } from 'framer-motion';

const TourCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        // Get the data directly from the service
        const data = await TourService.getParentCategories();
        setCategories(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    
    fetchCategories();
  }, []);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 24
      }
    }
  };

  // Map category slugs to image paths
  const categoryImages = {
    'economy': 'src/assets/images/Srilankan-elephants.avif',
    'value': 'src/assets/images/tomas-malik-CKEmZAw0Z8c-unsplash.jpg',
    'luxury': 'src/assets/images/tour-packages-inner.avif',
    'special': 'src/assets/images/Hot_air.avif'
  };

  if (loading) {
    return (
      <div className="py-12 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="h-8 bg-gray-200 rounded w-3/4 mx-auto mb-4"></div>
          <div className="h-4 bg-gray-200 rounded max-w-md mx-auto mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(4)].map((_, index) => (
              <div key={index} className="bg-gray-100 rounded-xl h-80 animate-pulse"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="py-12 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Explore Our Tour Packages
          </h2>
          <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto px-4 font-light">
            Find your perfect Sri Lankan adventure from our carefully curated tour categories
          </p>
        </motion.div>
        
        {/* Mobile view - App-like buttons */}
        <motion.div 
          className="block md:hidden mb-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="grid grid-cols-2 gap-3">
            {Array.isArray(categories) && categories.map((category, index) => (
              <motion.div
                key={category.id}
                variants={itemVariants}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to={`/tour-packages/${category.slug}`}
                  className="block h-full"
                >
                  <div className="relative rounded-xl overflow-hidden shadow-md transition-all duration-300">
                    <img 
                      src={categoryImages[category.slug] || category.imageUrl || 'https://via.placeholder.com/400x200'}
                      alt={category.name} 
                      className="w-full h-32 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                    
                    <div className="absolute bottom-0 left-0 right-0 p-3 flex flex-col">
                      <div className="flex items-center justify-between">
                        <h3 className="text-white font-medium text-lg">{category.name}</h3>
                        <span className="bg-white/90 text-xs px-2 py-1 rounded-full text-gray-800 font-medium">
                          {category.tourCount || 0}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
        
        {/* Desktop view - Original cards */}
        <motion.div 
          className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {Array.isArray(categories) && categories.map((category, index) => {
            const isHighlighted = index === 1;
            
            return (
              <motion.div
                key={category.id}
                variants={itemVariants}
                className="relative"
              >
                <Link
                  to={`/tour-packages/${category.slug}`}
                  className={`block rounded-lg overflow-hidden transition-all duration-300 
                  ${isHighlighted ? 'bg-lime-50' : 'bg-white border border-gray-200'} hover:shadow-lg`}
                >
                  <div className="relative h-40">
                    <img 
                      src={categoryImages[category.slug] || category.imageUrl || 'https://via.placeholder.com/400x200'}
                      alt={category.name} 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3 bg-white/90 px-3 py-1 rounded-full text-sm">
                      <span className="font-medium text-gray-800">{category.tourCount || 0}</span>
                      <span className="text-gray-500 ml-1">Tours</span>
                    </div>
                  </div>

                  <div className="p-4">
                    <h3 className="text-xl font-medium text-gray-800 mb-1">{category.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">
                      {category.slug === 'economy' ? 'No matter how constrained your budget, we\'ve crafted experiences that maximize value without compromising on Sri Lanka\'s beauty.' :
                       category.slug === 'value' ? 'You might remember that perfect vacation where everything felt just right—our value tours deliver that sweet spot of quality and affordability.' :
                       category.slug === 'luxury' ? 'Have you ever finally given in to the temptation of indulgence? Our luxury tours offer unforgettable premium experiences in paradise.' :
                       'For those seeking something beyond the ordinary, our special tours reveal hidden gems and exclusive experiences in Sri Lanka.'}
                    </p>
                    <div className="flex items-center justify-end text-sm">
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        className="h-4 w-4 text-lime-600"
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <Link
            to="/tour-packages"
            className="inline-flex items-center gap-2 text-lime-600 hover:text-lime-700 font-medium 
              text-lg transition-colors"
          >
            <span>View All Tour Packages</span>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-5 w-5" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default TourCategories;