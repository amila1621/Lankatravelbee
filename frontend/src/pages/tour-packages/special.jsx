import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import TourCard from '@/components/tours/TourCard';

export const SpecialTours = () => {
  // ...existing state declarations same as economy...

  useEffect(() => {
    if (currentPage === 1) {
      fetchSpecialTours();
    }
  }, []);

  const fetchSpecialTours = async (page = currentPage) => {
    try {
      const isLoadingMore = page > 1;
      if (isLoadingMore) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }

      const specialCategoryId = 7; // ID for special category
      const response = await fetch(
        `/api/category-tours/${specialCategoryId}?page=${page}&per_page=${toursPerPage}`
      );
      
      // ...rest of fetch logic same as economy...
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  // ...loading and error handling same as economy...

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold mb-8 text-center text-black"
        >
          Special Tours in Sri Lanka
        </motion.h1>
        
        // ...rest of JSX same as economy...
      </div>
    </div>
  );
};

export default SpecialTours;