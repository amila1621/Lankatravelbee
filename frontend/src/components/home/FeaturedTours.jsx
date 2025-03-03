import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import TourService from '@/services/tour';

const TourCard = ({ tour }) => {
  // Get category from tour title
  const getCategory = (title) => {
    if (title && title.toLowerCase().includes('luxury')) return 'Luxury';
    if (title && title.toLowerCase().includes('value')) return 'Value';
    if (title && title.toLowerCase().includes('economy')) return 'Economy';
    if (title && title.toLowerCase().includes('family')) return 'Family';
    if (title && title.toLowerCase().includes('adventure')) return 'Adventure';
    if (title && title.toLowerCase().includes('honeymoon')) return 'Honeymoon';
    if (title && title.toLowerCase().includes('wildlife')) return 'Wildlife';
    if (title && title.toLowerCase().includes('heritage')) return 'Heritage';
    if (title && title.toLowerCase().includes('cultural')) return 'Cultural';
    return 'Tour';
  };
  
  // Get badge color based on category
  const getBadgeColor = (category) => {
    const colors = {
      'Luxury': 'bg-amber-500 text-white',
      'Value': 'bg-blue-500 text-white',
      'Economy': 'bg-lime-500 text-white',
      'Family': 'bg-purple-500 text-white',
      'Adventure': 'bg-red-500 text-white',
      'Honeymoon': 'bg-pink-500 text-white',
      'Wildlife': 'bg-green-600 text-white',
      'Heritage': 'bg-yellow-600 text-white',
      'Cultural': 'bg-indigo-500 text-white',
      'Tour': 'bg-lime-600 text-white',
    };
    return colors[category] || 'bg-lime-600 text-white';
  };

  // Function to determine price level based on title
  const getPriceLevel = (title) => {
    if (title && title.toLowerCase().includes('luxury')) return 3;
    if (title && title.toLowerCase().includes('value')) return 2;
    return 1; // Economy or default
  };

  // Calculate price level and category
  const priceLevel = getPriceLevel(tour.title || '');
  const category = getCategory(tour.title);
  const badgeColor = getBadgeColor(category);
  
  // Extract duration from title or use default
  const getDuration = (title, defaultDuration) => {
    const durationMatch = title && title.match(/(\d+)\s*Nights?/i);
    return durationMatch ? `${durationMatch[1]} Nights` : defaultDuration;
  };
  
  const duration = getDuration(tour.title, tour.duration || 'Tour');

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="relative h-60 overflow-hidden">
        <img
          src={tour.image ? `${tour.image.startsWith('http') ? '' : 'http://127.0.0.1:5000'}${tour.image}` : '/src/assets/images/default-tour.jpg'}
          alt={tour.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <div className={`absolute top-4 right-4 py-1 px-3 rounded-full text-sm font-semibold shadow-md ${badgeColor}`}>
          {duration}
        </div>
        <div className="absolute top-4 left-4 py-1 px-3 rounded-full text-sm font-semibold shadow-md bg-white text-gray-800">
          {category}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2 min-h-[3.5rem]">{tour.title}</h3>
        
        <div className="flex items-center mb-3">
          <div className="text-yellow-500 mr-1">
            {Array(priceLevel).fill().map((_, i) => (
              <span key={i} className="text-lg">$</span>
            ))}
            <span className="text-gray-300">
              {Array(3 - priceLevel).fill().map((_, i) => (
                <span key={i} className="text-lg">$</span>
              ))}
            </span>
          </div>
          <span className="ml-2 px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
            {priceLevel === 3 ? 'Premium' : priceLevel === 2 ? 'Standard' : 'Budget'}
          </span>
        </div>
        
        <p className="text-gray-600 mb-4 line-clamp-2 min-h-[3rem]">
          {tour.description && tour.description.replace(/<\/?[^>]+(>|$)/g, "") || 'Explore the beauty of Sri Lanka with this amazing tour package.'}
        </p>
        
        <div className="flex justify-between items-center">
          <Link 
            to={tour.url || `/tour/${tour.slug || tour.id}`}
            className="text-lime-600 font-medium hover:text-lime-800 transition-colors flex items-center group"
          >
            View Details
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
          <div className="flex items-center text-gray-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="text-sm">Sri Lanka</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const FeaturedTours = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [tours, setTours] = useState([]);
  const [displayedTours, setDisplayedTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const toursPerPage = 12;
  
  // Define filters based on your tour categories
  const filters = [
    { id: 'all', label: 'All Tours' },
    { id: 'economy', label: 'Economy' },
    { id: 'value', label: 'Value' },
    { id: 'luxury', label: 'Luxury' },
    { id: 'honeymoon', label: 'Honeymoon' }
  ];
  
  // Fetch tours from API
  useEffect(() => {
    const fetchTours = async () => {
      try {
        setLoading(true);
        // Get initial tours with pagination (page 1, 12 items per page)
        const response = await TourService.getAllTours({
          page: 1,
          limit: toursPerPage
        });
        
        // Extract the tours array from the response
        let toursArray = [];
        
        if (response && typeof response === 'object' && Array.isArray(response.tours)) {
          toursArray = response.tours;
          setHasMore(response.has_next || false);
        } else if (Array.isArray(response)) {
          toursArray = response;
          setHasMore(toursArray.length >= toursPerPage); // Likely has more if exactly full page
        }
        
        if (toursArray.length > 0) {
          setTours(toursArray);
          setDisplayedTours(toursArray);
        } else {
          setTours([]);
          setDisplayedTours([]);
        }
        
        setLoading(false);
      } catch (err) {
        console.error('Error fetching tours:', err);
        setError('Failed to load tours. Please try again later.');
        setLoading(false);
      }
    };
    
    fetchTours();
  }, []);

  // Filter tours based on selected category
  useEffect(() => {
    const filtered = activeFilter === 'all' 
      ? tours 
      : tours.filter(tour => {
          return tour.title && tour.title.toLowerCase().includes(activeFilter.toLowerCase());
        });
    
    setDisplayedTours(filtered);
    // When filtering, if filtered length is exactly displayed length, we may have more
    setHasMore(filtered.length === tours.length && filtered.length % toursPerPage === 0);
  }, [activeFilter, tours]);

  // Load more tours
  const loadMore = async () => {
    try {
      const nextPage = page + 1;
      setPage(nextPage);
      
      // Fetch next page of tours
      const response = await TourService.getAllTours({
        page: nextPage,
        limit: toursPerPage,
        ...(activeFilter !== 'all' && { category: activeFilter })
      });
      
      let newTours = [];
      let hasMoreTours = false;
      
      if (response && typeof response === 'object' && Array.isArray(response.tours)) {
        newTours = response.tours;
        hasMoreTours = response.has_next || false;
      } else if (Array.isArray(response)) {
        newTours = response;
        hasMoreTours = newTours.length >= toursPerPage;
      }
      
      if (newTours.length > 0) {
        // Add new tours to the existing tours array
        const updatedTours = [...tours, ...newTours];
        setTours(updatedTours);
        
        // Update displayed tours based on filter
        const filtered = activeFilter === 'all' 
          ? updatedTours 
          : updatedTours.filter(tour => {
              return tour.title && tour.title.toLowerCase().includes(activeFilter.toLowerCase());
            });
            
        setDisplayedTours(filtered);
      }
      
      setHasMore(hasMoreTours);
    } catch (error) {
      console.error('Error loading more tours:', error);
      // Don't set error state to avoid removing existing tours from view
    }
  };

  // Change filter
  const changeFilter = (filterId) => {
    setActiveFilter(filterId);
    setPage(1);
  };

  // Render loading skeleton
  if (loading) {
    return (
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <div className="h-8 bg-gray-200 rounded w-64 mx-auto mb-4 animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded max-w-md mx-auto animate-pulse"></div>
          </div>
          
          <div className="flex justify-center gap-2 mb-10">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-10 w-24 bg-gray-200 rounded-full animate-pulse"></div>
            ))}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="bg-white rounded-lg overflow-hidden shadow-lg">
                <div className="h-56 bg-gray-300 animate-pulse"></div>
                <div className="p-6">
                  <div className="h-6 bg-gray-200 rounded mb-3 animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded w-24 mb-3 animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded mb-4 animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded w-32 animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Render error message
  if (error) {
    return (
      <section className="py-16 px-4">
        <div className="container mx-auto text-center">
          <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-lg mb-4 inline-block">
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          </div>
          <button 
            onClick={() => window.location.reload()}
            className="bg-lime-600 hover:bg-lime-700 text-white px-4 py-2 rounded-full transition-colors shadow-md"
          >
            Try Again
          </button>
        </div>
      </section>
    );
  }

  // Render no tours message
  if (!tours || tours.length === 0) {
    return (
      <section className="py-16 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Popular Tour Packages</h2>
          <p className="text-gray-600 mb-8">
            No tours available at the moment. Please check back later or request a custom tour.
          </p>
          <Link
            to="/request-quote"
            className="inline-block bg-lime-600 hover:bg-lime-700 text-white font-semibold py-3 px-8 rounded-full transition-colors shadow-md"
          >
            Request Custom Tour
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            <span className="inline-block relative">
              Popular Tour Packages
              <span className="absolute -bottom-2 left-0 w-full h-1 bg-lime-500 rounded"></span>
            </span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-6">
            Discover our most popular tours with unique experiences that showcase the best of Sri Lanka's
            natural beauty, rich culture, and warm hospitality.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map(filter => (
            <button
              key={filter.id}
              onClick={() => changeFilter(filter.id)}
              className={`px-5 py-2.5 rounded-full text-sm md:text-base font-medium transition-all duration-300 ${
                activeFilter === filter.id
                  ? 'bg-lime-600 text-white shadow-md transform scale-105'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Tours grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedTours.length > 0 ? (
            displayedTours.map(tour => (
              <TourCard key={tour.id} tour={tour} />
            ))
          ) : (
            <div className="col-span-3 text-center py-12 bg-white rounded-lg shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <p className="text-gray-500 mb-2">No tours found for this category.</p>
              <button 
                onClick={() => changeFilter('all')}
                className="text-lime-600 hover:text-lime-700 font-medium"
              >
                View all tours instead
              </button>
            </div>
          )}
        </div>
        
        <div className="text-center mt-12 space-y-6">
          {hasMore && (
            <button
              onClick={loadMore}
              className="bg-white hover:bg-gray-100 text-gray-800 font-semibold py-3 px-8 border border-gray-300 rounded-full transition-colors shadow-sm inline-flex items-center justify-center"
            >
              Load More Tours
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          )}
          <div>
            <Link
              to="/tour-packages"
              className="inline-block bg-lime-600 hover:bg-lime-700 text-white font-semibold py-3 px-8 rounded-full transition-colors shadow-md"
            >
              View All Tour Packages
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedTours;