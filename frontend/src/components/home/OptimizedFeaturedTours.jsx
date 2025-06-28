import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import OptimizedTourCard from '../tours/OptimizedTourCard';
import TourService from '@/services/tour';

const OptimizedFeaturedTours = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [tours, setTours] = useState([]);
  const [displayedTours, setDisplayedTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Only show 6 tours initially for performance
  const INITIAL_TOURS = 6;
  
  // Define filters based on your tour categories
  const filters = [
    { id: 'all', label: 'All Tours' },
    { id: 'economy', label: 'Economy' },
    { id: 'value', label: 'Value' },
    { id: 'luxury', label: 'Luxury' },
    { id: 'honeymoon', label: 'Honeymoon' }
  ];
  
  // Fetch only featured tours (limited number)
  useEffect(() => {
    const fetchFeaturedTours = async () => {
      try {
        setLoading(true);
        // Get only the first 6 tours for performance
        const response = await TourService.getAllTours({
          page: 1,
          limit: INITIAL_TOURS
        });
        
        // Extract the tours array from the response
        let toursArray = [];
        
        if (response && typeof response === 'object' && Array.isArray(response.tours)) {
          toursArray = response.tours.slice(0, INITIAL_TOURS);
        } else if (Array.isArray(response)) {
          toursArray = response.slice(0, INITIAL_TOURS);
        }
        
        setTours(toursArray);
        setDisplayedTours(toursArray);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching featured tours:', err);
        setError('Failed to load tours. Please try again later.');
        setLoading(false);
      }
    };
    
    fetchFeaturedTours();
  }, []);

  // Filter tours based on selected category
  useEffect(() => {
    const filtered = activeFilter === 'all' 
      ? tours 
      : tours.filter(tour => {
          return tour.title && tour.title.toLowerCase().includes(activeFilter.toLowerCase());
        });
    
    setDisplayedTours(filtered);
  }, [activeFilter, tours]);

  if (loading) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Popular Tour Packages</h2>
            <p className="mt-4 text-lg text-gray-600">
              Discover our most popular tours with unique experiences that showcase the best of Sri Lanka's natural beauty, rich culture, and warm hospitality.
            </p>
          </div>
          
          {/* Loading skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-lg animate-pulse">
                <div className="h-60 bg-gray-300"></div>
                <div className="p-6">
                  <div className="h-4 bg-gray-300 rounded mb-2"></div>
                  <div className="h-4 bg-gray-300 rounded w-3/4 mb-4"></div>
                  <div className="h-3 bg-gray-300 rounded mb-2"></div>
                  <div className="h-3 bg-gray-300 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-red-600">{error}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Popular Tour Packages</h2>
          <p className="mt-4 text-lg text-gray-600">
            Discover our most popular tours with unique experiences that showcase the best of Sri Lanka's natural beauty, rich culture, and warm hospitality.
          </p>
        </div>
        
        {/* Simplified Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === filter.id
                  ? 'bg-lime-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-gray-100 shadow-md'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
        
        {/* Tours Grid - Only 6 tours max */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {displayedTours.map((tour, index) => (
            <OptimizedTourCard key={tour.id} tour={tour} index={index} />
          ))}
        </div>
        
        {/* View All Tours Link */}
        <div className="text-center">
          <Link
            to="/tour-packages"
            className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-lime-600 hover:bg-lime-700 transition-colors duration-200"
          >
            View All Tour Packages
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default OptimizedFeaturedTours;
