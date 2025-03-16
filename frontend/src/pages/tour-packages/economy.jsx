import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import TourCard from '@/components/tours/TourCard';
import Breadcrumb from '@/components/common/Breadcrumb';

export const EconomyTours = () => {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const toursPerPage = 12;

  useEffect(() => {
    if (currentPage === 1) {
      fetchEconomyTours();
    }
  }, []);

  const fetchEconomyTours = async (page = currentPage) => {
    try {
      const isLoadingMore = page > 1;
      if (isLoadingMore) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }

      const economyCategoryId = 1;
      const response = await fetch(
        `/api/category-tours/${economyCategoryId}?page=${page}&per_page=${toursPerPage}`
      );
      
      if (!response.ok) throw new Error('Failed to fetch tours');
      const data = await response.json();
      
      if (page === 1) {
        setTours(data.tours || []);
      } else {
        setTours(prev => [...prev, ...(data.tours || [])]);
      }
      
      setHasMore(data.tours && data.tours.length === toursPerPage);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  const handleLoadMore = async () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    await fetchEconomyTours(nextPage);
  };

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-primary"></div>
    </div>
  );

  if (error) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-red-50 p-6 rounded-lg shadow-md">
        <h2 className="text-red-600 text-xl font-semibold">Error</h2>
        <p className="text-red-500">{error}</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <Breadcrumb 
        title="Economy Tours"
        items={[
          { name: 'Tour Packages', path: '/tour-packages' },
          { name: 'Economy Tours', path: '/tour-packages/economy' }
        ]}
      />

      <div className="container mx-auto px-4 py-12">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold mb-8 text-center text-black"
        >
          Economy Tours in Sri Lanka
        </motion.h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map((tour, index) => (
            <TourCard key={tour.id} tour={tour} index={index} />
          ))}
        </div>

        {hasMore && (
          <div className="flex justify-center mt-8">
            <button
              onClick={handleLoadMore}
              disabled={loadingMore}
              className="bg-primary hover:bg-primary/90 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition-all duration-300 disabled:opacity-50"
            >
              {loadingMore ? 'Loading...' : 'Load More'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default EconomyTours;