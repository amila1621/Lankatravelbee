import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import TourCard from '@/components/tours/TourCard';
import Breadcrumb from '@/components/common/Breadcrumb';

export const SpecialTours = () => {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const toursPerPage = 12;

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
    await fetchSpecialTours(nextPage);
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
      {/* Hero Section with Breadcrumb */}
      <div className="bg-gradient-to-r from-lime-600 to-lime-500 text-white">
        <div className="container mx-auto rounded-lg px-4 py-8 md:py-12">
          <Breadcrumb 
            title="Special Tours"
            items={[
              { name: 'Home', path: '/' },
              { name: 'Tour Packages', path: '/tour-packages' },
              { name: 'Special Tours', path: '/tour-packages/special' }
            ]}
            lightMode
          />
        </div>
      </div>

      {/* Tour Category Tabs */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-wrap gap-2 mb-8">
          {['All', 'Economy', 'Value', 'Luxury', 'Special'].map(cat => (
            <Link 
              key={cat} 
              to={cat === 'All' ? '/tour-packages' : `/tour-packages/${cat.toLowerCase()}`}
              className={`px-6 py-2 rounded-full border transition-colors ${
                cat === 'Special' 
                  ? 'bg-lime-600 text-white border-lime-600' 
                  : 'border-gray-300 hover:border-lime-600 hover:text-lime-600'
              }`}
            >
              {cat}
            </Link>
          ))}
        </div>

        {/* Tour Listings */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="bg-gray-200 animate-pulse rounded-lg h-64"></div>
            ))}
          </div>
        ) : (
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {tours.length > 0 ? (
              tours.map((tour, index) => (
                <TourCard key={tour.id} tour={tour} index={index} />
              ))
            ) : (
              <p className="col-span-3 text-center text-gray-500 py-8">No tours available in this category.</p>
            )}
          </motion.div>
        )}

        {/* Load More Button */}
        {hasMore && (
          <div className="flex justify-center mt-8">
            <button
              onClick={handleLoadMore}
              disabled={loadingMore}
              className="bg-lime-600 hover:bg-lime-700 text-white font-semibold py-3 px-6 rounded-full shadow-md transition-all duration-300 disabled:opacity-50"
            >
              {loadingMore ? 'Loading...' : 'Load More Tours'}
            </button>
          </div>
        )}

        {/* Call to Action */}
        <div className="bg-gray-50 rounded-lg p-8 text-center border border-gray-100 mt-12">
          <h2 className="text-2xl font-bold mb-4">Can't find what you're looking for?</h2>
          <p className="mb-6">We can create a custom tour package tailored to your preferences.</p>
          <Link 
            to="/contact-us" 
            className="bg-lime-600 text-white px-6 py-3 rounded-full hover:bg-lime-700 transition inline-block"
          >
            Contact Us for Custom Tours
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SpecialTours;