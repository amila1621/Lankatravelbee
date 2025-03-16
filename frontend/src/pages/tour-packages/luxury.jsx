import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import TourCard from '@/components/tours/TourCard';
import Breadcrumb from '@/components/common/Breadcrumb';

export const LuxuryTours = () => {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const toursPerPage = 10;

  useEffect(() => {
    if (currentPage === 1) {
      fetchLuxuryTours();
    }
  }, []);

  const fetchLuxuryTours = async (page = currentPage) => {
    try {
      const isLoadingMore = page > 1;
      if (isLoadingMore) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }

      const luxuryCategoryId = 5; // ID for luxury category
      const response = await fetch(
        `/api/category-tours/${luxuryCategoryId}?page=${page}&per_page=${toursPerPage}`
      );
      const data = await response.json();
      if (isLoadingMore) {
        setTours((prevTours) => [...prevTours, ...data.tours]);
      } else {
        setTours(data.tours);
      }
      setCurrentPage(page);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  if (loading && currentPage === 1) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <Breadcrumb 
        title="Luxury Tours"
        items={[
          { name: 'Tour Packages', path: '/tour-packages' },
          { name: 'Luxury Tours', path: '/tour-packages/luxury' }
        ]}
      />

      <div className="container mx-auto px-4 py-12">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold mb-8 text-center text-black"
        >
          Luxury Tours in Sri Lanka
        </motion.h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>

        {loadingMore && <div>Loading more...</div>}

        {!loadingMore && tours.length > 0 && (
          <button
            onClick={() => fetchLuxuryTours(currentPage + 1)}
            className="mt-8 px-4 py-2 bg-blue-500 text-white rounded"
          >
            Load More
          </button>
        )}
      </div>
    </div>
  );
};

export default LuxuryTours;