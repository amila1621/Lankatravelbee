import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Breadcrumb from '@/components/common/Breadcrumb';

export const TourDetail = () => {
  const { slug } = useParams();
  const [tour, setTour] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTour = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/tours/${slug}`);
        
        if (!response.ok) {
          throw new Error('Tour not found');
        }

        const data = await response.json();
        setTour(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTour();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Tour Not Found</h1>
          <p className="text-gray-600 mb-6">{error}</p>
          <Link 
            to="/tour-packages"
            className="bg-primary hover:bg-primary-color-hover text-white font-bold py-3 px-8 rounded-full"
          >
            View All Tours
          </Link>
        </div>
      </div>
    );
  }

  if (!tour) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gray-50"
    >
      {/* Breadcrumb */}
      <Breadcrumb 
        title={tour.title}
        items={[
          { name: 'Tour Packages', path: '/tour-packages' },
          { name: tour.title, path: `/tour/${slug}` }
        ]}
      />

      {/* Hero Section */}
      <div className="relative h-96">
        <img
          src={tour.image || '/src/assets/images/default-tour.jpg'}
          alt={tour.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40">
          <div className="container mx-auto h-full flex items-end pb-16 px-4">
            <div className="text-white">
              <h1 className="text-4xl font-bold mb-4">{tour.title}</h1>
              <div className="flex items-center gap-4">
                <span className="flex items-center">
                  <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {tour.duration}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-bold mb-4">Tour Overview</h2>
              <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: tour.description }} />
            </div>

            {tour.tour_days && tour.tour_days.length > 0 && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-2xl font-bold mb-4">Itinerary</h2>
                {tour.tour_days.map((day, index) => (
                  <div key={index} className="mb-6 last:mb-0">
                    <h3 className="text-xl font-semibold mb-2">Day {index + 1}</h3>
                    <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: day.description }} />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-8">
              <h3 className="text-xl font-bold mb-4">Request a Quote</h3>
              <p className="text-gray-600 mb-6">
                Interested in this tour? Get in touch with us for pricing and availability.
              </p>
              <Link
                to={`/request-quote?tour=${tour.id}`}
                className="block w-full bg-primary hover:bg-primary-color-hover text-white text-center font-bold py-3 px-8 rounded-full transition-colors"
              >
                Request Quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TourDetail;
