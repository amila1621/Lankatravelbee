import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Button from '@/components/common/Button';
import Breadcrumb from '@/components/common/Breadcrumb';

export const CarRentals = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [capacity, setCapacity] = useState('');
  const [maxPrice, setMaxPrice] = useState(1000); // Default max price for slider
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  useEffect(() => {
    // Fetch cars data from API
    const fetchCars = async () => {
      try {
        const response = await fetch('/api/cars');
        const data = await response.json();
        setCars(data.cars || []);
        
        // Extract unique categories
        const uniqueCategories = [...new Set(data.cars.map(car => car.category))];
        setCategories(uniqueCategories);
        
        // Find highest price for slider max
        if (data.cars && data.cars.length > 0) {
          const highestPrice = Math.ceil(Math.max(...data.cars.map(car => car.price_per_day)));
          setMaxPrice(highestPrice);
          // Set default max to the highest price
          setPriceRange({ min: 0, max: highestPrice });
        }
        
        setLoading(false);
      } catch (error) {
        console.error('Error fetching cars data:', error);
        setLoading(false);
      }
    };

    fetchCars();
    
    // Set document title
    document.title = 'Car Rentals - Lanka Travel Bee';
  }, []);

  // Filter cars based on category, search query, price range, and capacity
  const filteredCars = cars.filter(car => {
    const matchesCategory = selectedCategory === 'all' || car.category === selectedCategory;
    const matchesSearch = car.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         car.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = 
      (!priceRange.min || car.price_per_day >= Number(priceRange.min)) &&
      (!priceRange.max || car.price_per_day <= Number(priceRange.max));
    
    // Fix capacity filter logic
    let matchesCapacity = true;
    if (capacity) {
      // If specific capacity selected, match cars with exactly that many seats or more
      const capacityNumber = Number(capacity);
      matchesCapacity = car.seats >= capacityNumber;
    }
    
    return matchesCategory && matchesSearch && matchesPrice && matchesCapacity;
  });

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
    setSelectedCategory('all');
    setPriceRange({ min: 0, max: maxPrice });
    setCapacity('');
  };

  return (
    <>
      <Helmet>
        <title>Car Rentals - Lanka Travel Bee</title>
        <meta name="description" content="Rent reliable and comfortable vehicles with professional drivers in Sri Lanka. Choose from economy cars to luxury vehicles for your Sri Lanka journey." />
        <meta name="keywords" content="car rental Sri Lanka, hire car with driver, Sri Lanka transportation, luxury car rental Sri Lanka" />
      </Helmet>
      
      <div className="min-h-screen bg-gray-50">
        {/* Add style tag for range slider styling */}
        <style jsx>{`
          .range-slider::-webkit-slider-thumb {
            -webkit-appearance: none;
            appearance: none;
            width: 18px;
            height: 18px;
            border-radius: 50%;
            background: #10B981;
            cursor: pointer;
            border: 2px solid white;
            box-shadow: 0 0 2px rgba(0, 0, 0, 0.3);
          }
          
          .range-slider::-moz-range-thumb {
            width: 18px;
            height: 18px;
            border-radius: 50%;
            background: #10B981;
            cursor: pointer;
            border: 2px solid white;
            box-shadow: 0 0 2px rgba(0, 0, 0, 0.3);
          }
          
          .range-slider:focus {
            outline: none;
          }
        `}</style>

        {/* Hero Section with Breadcrumb */}
        <div className="bg-gradient-to-r from-primary to-primary/80 text-white">
          <div className="container mx-auto rounded-lg px-4 py-8 md:py-12">
            <Breadcrumb 
              title="Car Rentals"
              items={[
                { name: 'Home', path: '/' },
                { name: 'Car Rentals', path: '/car-rentals' }
              ]}
              lightMode
            />
          </div>
        </div>

        {/* Filter Section */}
        <div className="container mx-auto px-4 -mt-6 md:-mt-8">
          <div className="bg-white rounded-lg shadow-lg p-4 md:p-6 mb-4 md:mb-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              {/* Search input */}
              <div className="col-span-2 md:col-span-1">
                <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">Search</label>
                <input
                  type="text"
                  id="search"
                  name="search"
                  placeholder="Search for cars..."
                  className="w-full px-3 py-1.5 md:px-4 md:py-2 border border-gray-200 rounded-md focus:border-primary focus:outline-none text-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
              {/* Category dropdown */}
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select
                  id="category"
                  name="category"
                  className="w-full px-3 py-1.5 md:px-4 md:py-2 border border-gray-200 rounded-md focus:border-primary focus:outline-none text-sm"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <option value="all">All Categories</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
              
              {/* Capacity dropdown */}
              <div>
                <label htmlFor="capacity" className="block text-sm font-medium text-gray-700 mb-1">Capacity</label>
                <select
                  id="capacity"
                  name="capacity"
                  className="w-full px-3 py-1.5 md:px-4 md:py-2 border border-gray-200 rounded-md focus:border-primary focus:outline-none text-sm"
                  value={capacity}
                  onChange={(e) => setCapacity(e.target.value)}
                >
                  <option value="">Any Capacity</option>
                  <option value="2">2+ Seats</option>
                  <option value="4">4+ Seats</option>
                  <option value="5">5+ Seats</option>
                  <option value="7">7+ Seats</option>
                </select>
              </div>
              
              {/* Price Range with Reset Icon */}
              <div className="col-span-2 md:col-span-1 flex items-center space-x-2">
                <div className="flex-1">
                  <label htmlFor="minPrice" className="block text-sm font-medium text-gray-700 mb-1">
                    Price Range: <span className="text-primary font-semibold">${priceRange.min || 0} - ${priceRange.max || maxPrice}</span>
                  </label>
                  <div className="relative h-6">
                    <input
                      type="range"
                      id="minPrice"
                      name="minPrice"
                      min={0}
                      max={maxPrice}
                      value={priceRange.min || 0}
                      onChange={handlePriceChange}
                      className="absolute w-full h-2 bg-green-100 rounded-full appearance-none cursor-pointer range-slider"
                    />
                    <input
                      type="range"
                      id="maxPrice"
                      name="maxPrice"
                      min={0}
                      max={maxPrice}
                      value={priceRange.max || maxPrice}
                      onChange={handlePriceChange}
                      className="absolute w-full h-2 bg-transparent rounded-full appearance-none cursor-pointer range-slider"
                    />
                  </div>
                </div>
                <button
                  onClick={resetFilters}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors mt-2"
                  title="Reset Filters"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Car Listings */}
        <div className="container mx-auto px-4 py-4 md:py-8">
          <div className="flex justify-between items-center mb-4 md:mb-6">
            <h2 className="text-xl md:text-2xl font-bold">Available Vehicles ({filteredCars.length})</h2>
            <div className="text-sm text-gray-500">
              <span className="hidden md:inline">Showing </span>{filteredCars.length} of {cars.length}
            </div>
          </div>
          
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-10 w-10 md:h-12 md:w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : filteredCars.length === 0 ? (
            <div className="text-center py-8 md:py-12 bg-white rounded-lg shadow-md">
              <p className="text-lg md:text-xl text-gray-600">No vehicles found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {filteredCars.map(car => (
                <div key={car.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <img 
                    src={car.image || '/images/car-placeholder.jpg'} 
                    alt={car.name} 
                    className="w-full h-40 md:h-48 object-cover"
                  />
                  <div className="p-4 md:p-6">
                    <div className="flex justify-between items-start">
                      <h3 className="text-lg md:text-xl font-bold">{car.name}</h3>
                      <span className="bg-secondary/20 text-primary text-xs font-medium px-2 py-0.5 rounded">
                        {car.category}
                      </span>
                    </div>
                    <div className="mt-2 text-xs md:text-sm text-gray-600">
                      <div className="flex items-center mb-1">
                        <svg className="w-3 h-3 md:w-4 md:h-4 mr-1 text-primary" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M8 9a2 2 0 100-4 2 2 0 000 4zm0 1a3 3 0 100-6 3 3 0 000 6z"></path>
                          <path fillRule="evenodd" d="M8 1a7 7 0 100 14A7 7 0 008 1zM3 8a5 5 0 1110 0A5 5 0 013 8z" clipRule="evenodd"></path>
                        </svg>
                        {car.seats} seats
                      </div>
                      <div className="flex items-center">
                        <svg className="w-3 h-3 md:w-4 md:h-4 mr-1 text-primary" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"></path>
                        </svg>
                        {car.transmission}
                      </div>
                    </div>
                    <div className="mt-3 md:mt-4 flex justify-between items-center">
                      <span className="text-base md:text-lg font-bold text-primary">${car.price_per_day}/day</span>
                      <Button 
                        to={`/request-quote?carName=${encodeURIComponent(car.name)}`} 
                        variant="primary"
                        className="text-xs md:text-sm py-1 md:py-2 px-2 md:px-3"
                      >
                        Book Now
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Rental Process Section */}
        <div className="bg-gray-50 py-8 md:py-12">
          <div className="container mx-auto px-4">
            <div className="bg-white rounded-lg shadow-lg p-4 md:p-8">
              <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 text-center">Car Rental Process</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                <div className="text-center">
                  <div className="bg-secondary rounded-full w-12 h-12 md:w-16 md:h-16 flex items-center justify-center mx-auto mb-3 md:mb-4">
                    <span className="text-primary text-xl md:text-2xl font-bold">1</span>
                  </div>
                  <h3 className="text-lg md:text-xl font-semibold mb-1 md:mb-2">Select Your Car</h3>
                  <p className="text-sm md:text-base text-gray-600">Choose from our wide range of vehicles.</p>
                </div>
                <div className="text-center">
                  <div className="bg-secondary rounded-full w-12 h-12 md:w-16 md:h-16 flex items-center justify-center mx-auto mb-3 md:mb-4">
                    <span className="text-primary text-xl md:text-2xl font-bold">2</span>
                  </div>
                  <h3 className="text-lg md:text-xl font-semibold mb-1 md:mb-2">Make Reservation</h3>
                  <p className="text-sm md:text-base text-gray-600">Complete your booking details.</p>
                </div>
                <div className="text-center">
                  <div className="bg-secondary rounded-full w-12 h-12 md:w-16 md:h-16 flex items-center justify-center mx-auto mb-3 md:mb-4">
                    <span className="text-primary text-xl md:text-2xl font-bold">3</span>
                  </div>
                  <h3 className="text-lg md:text-xl font-semibold mb-1 md:mb-2">Start Your Journey</h3>
                  <p className="text-sm md:text-base text-gray-600">Begin your adventure in Sri Lanka.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Call to Action */}
        <div className="bg-primary text-white py-8 md:py-12">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4">Need Help Choosing a Vehicle?</h2>
            <p className="text-base md:text-xl mb-6 md:mb-8">Our team is here to help you find the perfect car.</p>
            <div className="space-x-3 md:space-x-4">
              <Button 
                variant="outline-white" 
                to="/contact"
                className="text-sm md:text-base py-1.5 md:py-2"
              >
                Contact Us
              </Button>
              <Button 
                variant="secondary" 
                to="/car-rentals/quote"
                className="text-sm md:text-base py-1.5 md:py-2"
              >
                Get a Quote
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CarRentals;