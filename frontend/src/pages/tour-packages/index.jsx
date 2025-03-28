import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axiosInstance from '@/services/api';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import Breadcrumb from '@/components/common/Breadcrumb';  
import TourCard from '@/components/tours/TourCard';

const TourPackages = () => {
  const [categoryTours, setCategoryTours] = useState({
    economy: [],
    value: [],
    luxury: [],
    special: []
  });
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [duration, setDuration] = useState('');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 5000 });
  const [destination, setDestination] = useState('');
  const [destinations, setDestinations] = useState([]);
  const [maxPrice, setMaxPrice] = useState(5000);
  const [allTours, setAllTours] = useState([]);
  const [filteredTours, setFilteredTours] = useState([]);

  useEffect(() => {
    const fetchTours = async () => {
      try {
        setLoading(true);
        const [economyRes, valueRes, luxuryRes, specialRes] = await Promise.all([
          axiosInstance.get('/tours?category=economy&limit=3'),
          axiosInstance.get('/tours?category=value&limit=3'),
          axiosInstance.get('/tours?category=luxury&limit=3'),
          axiosInstance.get('/tours?category=special&limit=3')
        ]);

        console.log("API Responses:", {
          economy: economyRes.data,
          value: valueRes.data,
          luxury: luxuryRes.data,
          special: specialRes.data
        });

        // Extract tours correctly based on the actual response format
        // The response data is already an array, so use it directly
        const ecoTours = Array.isArray(economyRes.data) ? economyRes.data : 
                        (economyRes.data?.tours || economyRes.data?.data || []);
        const valueTours = Array.isArray(valueRes.data) ? valueRes.data : 
                          (valueRes.data?.tours || valueRes.data?.data || []);
        const luxuryTours = Array.isArray(luxuryRes.data) ? luxuryRes.data : 
                           (luxuryRes.data?.tours || luxuryRes.data?.data || []);
        const specialTours = Array.isArray(specialRes.data) ? specialRes.data : 
                            (specialRes.data?.tours || specialRes.data?.data || []);

        console.log("Processed tours:", {
          economy: ecoTours.length,
          value: valueTours.length,
          luxury: luxuryTours.length,
          special: specialTours.length
        });

        // Combine all tours for filtering
        const combinedTours = [...ecoTours, ...valueTours, ...luxuryTours, ...specialTours];
        setAllTours(combinedTours);
        setFilteredTours(combinedTours);

        setCategoryTours({
          economy: ecoTours,
          value: valueTours,
          luxury: luxuryTours,
          special: specialTours
        });

        // Extract unique destinations
        const uniqueDestinations = [...new Set(combinedTours.flatMap(tour => tour.destinations || []))];
        setDestinations(uniqueDestinations);

        // Find highest price for slider max
        if (combinedTours.length > 0) {
          const highestPrice = Math.ceil(Math.max(...combinedTours.map(tour => 
            typeof tour.price_usd === 'number' ? tour.price_usd : 0
          )));
          setMaxPrice(Math.max(highestPrice, 5000)); // Ensure a reasonable minimum max price
          setPriceRange({ min: 0, max: highestPrice });
        }
      } catch (error) {
        console.error('Error fetching tour packages:', error);
        // Display more detailed error information
        if (error.response) {
          console.error('Error response:', error.response.data);
          console.error('Status code:', error.response.status);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchTours();
    
    // Set document title
    document.title = 'Tour Packages - Lanka Travel Bee';
    
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  // Apply filters when they change
  useEffect(() => {
    filterTours();
  }, [searchQuery, duration, priceRange, destination]);

  // Filter tours based on criteria
  const filterTours = () => {
    if (!allTours.length) return;
    
    const filtered = allTours.filter(tour => {
      const matchesSearch = tour.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (tour.description && tour.description.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesDuration = !duration || (tour.duration && tour.duration.includes(duration));
      
      const matchesPrice = 
        (!priceRange.min || tour.price_usd >= Number(priceRange.min)) &&
        (!priceRange.max || tour.price_usd <= Number(priceRange.max));
      
      const matchesDestination = !destination || 
        (tour.destinations && tour.destinations.some(dest => 
          dest.toLowerCase().includes(destination.toLowerCase())
        ));
      
      return matchesSearch && matchesDuration && matchesPrice && matchesDestination;
    });
    
    setFilteredTours(filtered);
  };

  // Handler for price range slider
  const handlePriceChange = (e) => {
    const value = e.target.value;
    if (e.target.id === "minPrice") {
      setPriceRange(prev => ({ ...prev, min: parseInt(value) }));
    } else {
      setPriceRange(prev => ({ ...prev, max: parseInt(value) }));
    }
  };

  // Reset filters
  const resetFilters = () => {
    setSearchQuery('');
    setDuration('');
    setPriceRange({ min: 0, max: maxPrice });
    setDestination('');
  };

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
      opacity: 1
    }
  };

  const renderCategorySection = (title, tours, linkPath) => {
    console.log(`Rendering ${title} with ${tours?.length || 0} tours`);
    return (
      <section className="mb-16">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
          {/* <Link 
            to={linkPath} 
            className="text-lime-600 font-medium hover:text-lime-700 flex items-center"
          >
            View All <span className="ml-1">→</span>
          </Link> */}
        </div>
        
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-gray-200 animate-pulse rounded-lg h-64"></div>
            ))}
          </div>
        ) : (
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {Array.isArray(tours) && tours.length > 0 ? (
              tours.map((tour, index) => (
                <TourCard key={tour.id || index} tour={tour} index={index} />
              ))
            ) : (
              <p className="col-span-3 text-center text-gray-500">
                {loading ? "Loading tours..." : "No tours available in this category. Please check back later."}
              </p>
            )}
          </motion.div>
        )}
      </section>
    );
  };

  return (
    <>
      <Helmet>
        <title>Tour Packages - Lanka Travel Bee</title>
        <meta name="description" content="Explore our carefully curated Sri Lanka tour packages from economy to luxury options. Discover the best of Sri Lanka with our guided tours." />
        <meta name="keywords" content="Sri Lanka tour packages, Sri Lanka guided tours, economy tours, luxury tours, Sri Lanka vacation packages" />
      </Helmet>
      
      {/* Add style tag for range slider styling */}
      <style jsx>{`
        .range-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: #65a30d;
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 0 2px rgba(0, 0, 0, 0.3);
        }
        
        .range-slider::-moz-range-thumb {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: #65a30d;
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 0 2px rgba(0, 0, 0, 0.3);
        }
        
        .range-slider:focus {
          outline: none;
        }
      `}</style>
    
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section with Breadcrumb */}
        <div className="bg-gradient-to-r from-lime-600 to-lime-500 text-white">
          <div className="container mx-auto rounded-lg px-4 py-8 md:py-12">
            <Breadcrumb />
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
                  cat === 'All' 
                    ? 'bg-lime-600 text-white border-lime-600' 
                    : 'border-gray-300 hover:border-lime-600 hover:text-lime-600'
                }`}
              >
                {cat}
              </Link>
            ))}
          </div>

          {/* Filtered Tours Results */}
          {searchQuery || duration || destination || priceRange.min > 0 || priceRange.max < maxPrice ? (
            <section className="mb-16">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Search Results ({filteredTours.length})</h2>
              
              {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="bg-gray-200 animate-pulse rounded-lg h-64"></div>
                  ))}
                </div>
              ) : (
                <motion.div 
                  className="grid grid-cols-1 md:grid-cols-3 gap-6"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {filteredTours.length > 0 ? (
                    filteredTours.map((tour, index) => (
                      <TourCard key={tour.id} tour={tour} index={index} />
                    ))
                  ) : (
                    <p className="col-span-3 text-center text-gray-500 py-8">No tours found matching your search criteria.</p>
                  )}
                </motion.div>
              )}
            </section>
          ) : (
            /* Tour Categories */
            <div className="mb-12">
              {renderCategorySection('Economy Tours', categoryTours.economy, '/tour-packages/economy')}
              {renderCategorySection('Value Tours', categoryTours.value, '/tour-packages/value')}
              {renderCategorySection('Luxury Tours', categoryTours.luxury, '/tour-packages/luxury')}
              {renderCategorySection('Special Tours', categoryTours.special, '/tour-packages/special')}
            </div>
          )}
          
          {/* Call to Action */}
          <div className="bg-gray-50 rounded-lg p-8 text-center border border-gray-100">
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
    </>
  );
};

export default TourPackages;