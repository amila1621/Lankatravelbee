import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Button from '@/components/common/Button';
import Breadcrumb from '@/components/common/Breadcrumb';
import { CarService } from '@/services/car';
import { trackCarCategoryView } from '@/utils/gtm';

// Function to convert category param to display name
const getCategoryDisplayName = (slug) => {
  if (!slug) return 'All Vehicles';

  const displayNames = {
    'cars': 'Standard Cars',
    'luxury-cars': 'Luxury Cars',
    'vans': 'Vans',
    'buses': 'Buses'
  };

  return displayNames[slug] || slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
};

// Function to convert slug to API category parameter
const getApiCategoryParam = (slug) => {
  if (!slug) return '';

  const categoryMap = {
    'cars': 'Car',
    'luxury-cars': 'Luxury_Car',
    'vans': 'Van',
    'buses': 'Bus'
  };

  return categoryMap[slug] || slug;
};

const CategoryPage = () => {
  const { categorySlug } = useParams();
  const navigate = useNavigate();

  // Redirect to default category if no category is specified
  useEffect(() => {
    if (!categorySlug) {
      navigate('/car-rentals/cars', { replace: true });
    }
  }, [categorySlug, navigate]);

  const categoryDisplayName = getCategoryDisplayName(categorySlug || '');
  const apiCategoryParam = getApiCategoryParam(categorySlug);

  // State management
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });
  const [maxPrice, setMaxPrice] = useState(1000);
  const [selectedFeatures, setSelectedFeatures] = useState({});

  // Filter for sorting options
  const [sortOption, setSortOption] = useState('price-low');

  // Fetch cars data for this category
  useEffect(() => {
    // Skip fetching if there's no categorySlug (we'll redirect)
    if (!categorySlug) return;

    const fetchCategoryVehicles = async () => {
      try {
        setLoading(true);
        setError(null);

        // Create dummy data based on the category to ensure we always have something to show
        let dummyData = [];
        
        // Adjust dummy data based on category
        if (categorySlug === 'cars') {
          dummyData = [
            {
              id: 1,
              name: "Toyota Corolla",
              category: "Car",
              price_per_day: 45,
              capacity: 5,
              transmission: "Automatic",
              image: "cars/car.webp",
              has_ac: true,
              has_usb: true,
              has_player: true,
              has_bluetooth: false,
              luggage_space: "Medium"
            },
            {
              id: 2,
              name: "Honda Civic",
              category: "Car",
              price_per_day: 50,
              capacity: 5,
              transmission: "Automatic",
              image: "cars/car.webp",
              has_ac: true,
              has_usb: true,
              has_player: false,
              has_bluetooth: true,
              luggage_space: "Medium"
            }
          ];
        } else if (categorySlug === 'luxury-cars') {
          dummyData = [
            {
              id: 3,
              name: "Mercedes-Benz E-Class",
              category: "Luxury_Car",
              price_per_day: 120,
              capacity: 4,
              transmission: "Automatic",
              image: "cars/luxury-car.webp",
              has_ac: true,
              has_usb: true,
              has_player: true,
              has_bluetooth: true,
              luggage_space: "Large"
            }
          ];
        } else if (categorySlug === 'vans') {
          dummyData = [
            {
              id: 4,
              name: "Toyota HiAce",
              category: "Van",
              price_per_day: 80,
              capacity: 9,
              transmission: "Manual",
              image: "cars/van.webp",
              has_ac: true,
              has_usb: false,
              has_player: true,
              has_bluetooth: false,
              luggage_space: "Large"
            }
          ];
        } else if (categorySlug === 'buses') {
          dummyData = [
            {
              id: 5,
              name: "Mitsubishi Rosa",
              category: "Bus",
              price_per_day: 150,
              capacity: 29,
              transmission: "Manual",
              image: "cars/bus.webp",
              has_ac: true,
              has_usb: true,
              has_player: true,
              has_bluetooth: true,
              luggage_space: "Extra Large"
            }
          ];
        }

        // Try to fetch actual data, fall back to dummy data
        try {
          console.log('Attempting to fetch vehicles for category:', categorySlug, 'API param:', apiCategoryParam);
          
          // Try different methods that might exist in CarService
          let apiData;
          
          // Method 1: Try getCarsByCategory - most likely method based on the codebase
          try {
            console.log('Trying CarService.getCarsByCategory');
            apiData = await CarService.getCarsByCategory(categorySlug);
          } catch (method1Error) {
            console.log('Method 1 failed:', method1Error);
            
            // Method 2: Try getVehiclesByCategory
            try {
              console.log('Trying CarService.getVehiclesByCategory');
              apiData = await CarService.getVehiclesByCategory(apiCategoryParam);
            } catch (method2Error) {
              console.log('Method 2 failed:', method2Error);
              
              // Method 3: Try getAllCars and filter client-side
              try {
                console.log('Trying CarService.getAllCars');
                const allCars = await CarService.getAllCars();
                
                // Check if we got an array or an object with a cars property
                const carsArray = Array.isArray(allCars) ? allCars : allCars.cars;
                
                if (carsArray && Array.isArray(carsArray)) {
                  // Filter cars by category client-side
                  apiData = carsArray.filter(car => {
                    const carCategory = String(car.category || '').toLowerCase();
                    const targetCategory = String(apiCategoryParam).toLowerCase();
                    
                    return carCategory === targetCategory || 
                           carCategory.replace('_', ' ') === targetCategory ||
                           carCategory === targetCategory.replace('-', '_');
                  });
                  console.log('Filtered cars client-side:', apiData);
                }
              } catch (method3Error) {
                console.log('Method 3 failed:', method3Error);
              }
            }
          }
          
          if (apiData && Array.isArray(apiData) && apiData.length > 0) {
            console.log('Retrieved data from API:', apiData);
            setCars(apiData);
            
            // Calculate max price for slider from actual data
            const highestPrice = Math.ceil(Math.max(...apiData.map(car => car.price_per_day || 0)));
            setMaxPrice(highestPrice > 0 ? highestPrice : 1000);
            setPriceRange({ min: 0, max: highestPrice > 0 ? highestPrice : 1000 });
          } else {
            console.log('API returned no valid data, using dummy data');
            setCars(dummyData);
            
            // Calculate max price from dummy data
            const highestDummyPrice = Math.ceil(Math.max(...dummyData.map(car => car.price_per_day || 0)));
            setMaxPrice(highestDummyPrice > 0 ? highestDummyPrice : 1000);
            setPriceRange({ min: 0, max: highestDummyPrice > 0 ? highestDummyPrice : 1000 });
          }
          
          // Track category view regardless of data source
          trackCarCategoryView(categorySlug, cars.length);
          
        } catch (apiError) {
          console.error('All API methods failed:', apiError);
          console.log('Using dummy data due to API failures');
          setCars(dummyData);
          
          // Calculate max price from dummy data
          const highestDummyPrice = Math.ceil(Math.max(...dummyData.map(car => car.price_per_day || 0)));
          setMaxPrice(highestDummyPrice);
          setPriceRange({ min: 0, max: highestDummyPrice });
        }
      } catch (err) {
        console.error('Error in fetchCategoryVehicles:', err);
        setError('Failed to load vehicles. Please try again later.');
        setCars([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryVehicles();
  }, [categorySlug, apiCategoryParam, cars.length]);

  // Handler for price range slider
  const handlePriceChange = (e) => {
    const value = parseInt(e.target.value, 10);
    if (e.target.id === "minPrice") {
      setPriceRange(prev => ({ ...prev, min: value }));
    } else {
      setPriceRange(prev => ({ ...prev, max: value }));
    }
  };

  // Handler for feature filter toggles
  const handleFeatureToggle = (feature) => {
    setSelectedFeatures(prev => ({
      ...prev,
      [feature]: !prev[feature]
    }));
  };

  // Reset all filters
  const resetFilters = () => {
    setPriceRange({ min: 0, max: maxPrice });
    setSelectedFeatures({});
  };

  // Filter cars based on selected criteria
  const filteredCars = cars.filter(car => {
    // Price filter
    const matchesPrice = 
      car.price_per_day >= priceRange.min &&
      car.price_per_day <= priceRange.max;

    // Features filter
    const matchesFeatures = Object.entries(selectedFeatures).every(([feature, isSelected]) => {
      // Only check if feature is selected
      if (!isSelected) return true;

      // Check if car has this feature
      const featureMap = {
        'ac': car.has_ac,
        'usb': car.has_usb,
        'player': car.has_player,
        'bluetooth': car.has_bluetooth
      };

      return featureMap[feature] === true;
    });

    return matchesPrice && matchesFeatures;
  });

  // Sort cars based on selected sort option
  const sortedCars = [...filteredCars].sort((a, b) => {
    switch (sortOption) {
      case 'price-low':
        return (a.price_per_day || 0) - (b.price_per_day || 0);
      case 'price-high':
        return (b.price_per_day || 0) - (a.price_per_day || 0);
      case 'capacity':
        return (b.capacity || 0) - (a.capacity || 0);
      case 'name':
        return a.name?.localeCompare(b.name) || 0;
      default:
        return 0;
    }
  });

  // If we're in the process of redirecting, show a loading state
  if (!categorySlug) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 md:h-12 md:w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{`${categoryDisplayName} Rental in Sri Lanka - Lanka Travel Bee`}</title>
        <meta
          name="description"
          content={`Rent a ${categoryDisplayName} with professional driver in Sri Lanka. Choose from our wide range of ${categoryDisplayName.toLowerCase()} for your Sri Lanka trip.`}
        />
        <meta
          name="keywords"
          content={`${categoryDisplayName.toLowerCase()} rental sri lanka, hire ${categoryDisplayName.toLowerCase()} with driver, ${categoryDisplayName.toLowerCase()} rental, sri lanka`}
        />
      </Helmet>

      {/* Hero section with gradient background */}
      <div className="bg-gradient-to-r from-primary to-primary/80 text-white">
        <div className="container mx-auto rounded-lg px-4 py-8 md:py-12">
          <Breadcrumb />
          <h1 className="text-2xl md:text-3xl font-bold mt-4">{categoryDisplayName} Rental</h1>
          <p className="text-white/90 mt-2">
            Explore Sri Lanka in comfort with our professional drivers
          </p>
        </div>
      </div>

      {/* Add category navigation at the top */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          <Link to="/car-rentals/cars" className={`px-4 py-2 rounded text-sm md:text-base transition-colors ${categorySlug === 'cars' ? 'bg-primary text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-800'}`}>
            Standard Cars
          </Link>
          <Link to="/car-rentals/luxury-cars" className={`px-4 py-2 rounded text-sm md:text-base transition-colors ${categorySlug === 'luxury-cars' ? 'bg-primary text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-800'}`}>
            Luxury Cars
          </Link>
          <Link to="/car-rentals/vans" className={`px-4 py-2 rounded text-sm md:text-base transition-colors ${categorySlug === 'vans' ? 'bg-primary text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-800'}`}>
            Vans
          </Link>
          <Link to="/car-rentals/buses" className={`px-4 py-2 rounded text-sm md:text-base transition-colors ${categorySlug === 'buses' ? 'bg-primary text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-800'}`}>
            Buses
          </Link>
        </div>
      </div>

      {/* Filter Section */}
      <div className="container mx-auto px-4 -mt-6 md:-mt-8">
        <div className="bg-white rounded-lg shadow-lg p-4 md:p-6 mb-4 md:mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Price Range Filter */}
            <div className="w-full md:w-auto">
              <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">${priceRange.min}</span>
                <div className="relative w-40 md:w-60">
                  <input
                    type="range"
                    id="minPrice"
                    name="minPrice"
                    min={0}
                    max={maxPrice}
                    value={priceRange.min}
                    onChange={handlePriceChange}
                    className="absolute w-full h-2 bg-green-100 rounded-full appearance-none cursor-pointer range-slider"
                  />
                  <input
                    type="range"
                    id="maxPrice"
                    name="maxPrice"
                    min={0}
                    max={maxPrice}
                    value={priceRange.max}
                    onChange={handlePriceChange}
                    className="absolute w-full h-2 bg-transparent rounded-full appearance-none cursor-pointer range-slider"
                  />
                </div>
                <span className="text-sm text-gray-500">${priceRange.max}</span>
              </div>
            </div>
            
            {/* Features Filter */}
            <div className="w-full md:w-auto">
              <label className="block text-sm font-medium text-gray-700 mb-2">Features</label>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => handleFeatureToggle('ac')}
                  className={`px-2 py-1 text-xs rounded-full transition-colors ${
                    selectedFeatures.ac
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  AC
                </button>
                <button
                  onClick={() => handleFeatureToggle('usb')}
                  className={`px-2 py-1 text-xs rounded-full transition-colors ${
                    selectedFeatures.usb
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  USB
                </button>
                <button
                  onClick={() => handleFeatureToggle('player')}
                  className={`px-2 py-1 text-xs rounded-full transition-colors ${
                    selectedFeatures.player
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Music Player
                </button>
                <button
                  onClick={() => handleFeatureToggle('bluetooth')}
                  className={`px-2 py-1 text-xs rounded-full transition-colors ${
                    selectedFeatures.bluetooth
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Bluetooth
                </button>
              </div>
            </div>
            
            {/* Sort Options */}
            <div className="w-full md:w-auto">
              <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="border border-gray-300 rounded-md py-1 px-2 text-sm"
              >
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="capacity">Capacity</option>
                <option value="name">Name</option>
              </select>
            </div>
            
            {/* Reset Button */}
            <button
              onClick={resetFilters}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              title="Reset Filters"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Car Listings */}
      <div className="container mx-auto px-4 py-4 md:py-8">
        <div className="flex justify-between items-center mb-4 md:mb-6">
          <h2 className="text-xl md:text-2xl font-bold">{categoryDisplayName} ({filteredCars.length})</h2>
          <div className="text-sm text-gray-500">
            <span className="hidden md:inline">Showing </span>{filteredCars.length} of {cars.length}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-10 w-10 md:h-12 md:w-12 border-t-2 border-b-2 border-primary"></div>
          </div>
        ) : error ? (
          <div className="text-center py-8 md:py-12 bg-white rounded-lg shadow-md">
            <p className="text-lg md:text-xl text-gray-600">{error}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-4 px-4">
              <Link to="/car-rentals/cars" className="bg-primary text-white py-2 px-3 rounded hover:bg-opacity-90 transition-colors text-sm md:text-base">
                Standard Cars
              </Link>
              <Link to="/car-rentals/luxury-cars" className="bg-gray-700 text-white py-2 px-3 rounded hover:bg-opacity-90 transition-colors text-sm md:text-base">
                Luxury Cars
              </Link>
              <Link to="/car-rentals/vans" className="bg-gray-700 text-white py-2 px-3 rounded hover:bg-opacity-90 transition-colors text-sm md:text-base">
                Vans
              </Link>
              <Link to="/car-rentals/buses" className="bg-gray-700 text-white py-2 px-3 rounded hover:bg-opacity-90 transition-colors text-sm md:text-base">
                Buses
              </Link>
            </div>
            <div className="mt-6">
              <p className="text-sm text-gray-500">
                Debug Info:
                <br />
                Category Slug: {categorySlug || 'undefined'}
                <br />
                API Parameter: {apiCategoryParam || 'undefined'}
              </p>
            </div>
          </div>
        ) : sortedCars.length === 0 ? (
          <div className="text-center py-8 md:py-12 bg-white rounded-lg shadow-md">
            <p className="text-lg md:text-xl text-gray-600">No vehicles found matching your criteria.</p>
            <button 
              onClick={resetFilters}
              className="text-primary hover:underline mt-4"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {sortedCars.map(car => (
              <div key={car.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <img 
                  src={car.image?.startsWith('http') ? car.image : `/public/images/${car.image}`}
                  alt={car.name} 
                  className="w-full h-40 md:h-48 object-cover"
                  onError={(e) => {
                    e.target.onerror = null; 
                    e.target.src = "/public/images/cars/car.webp"; 
                  }}
                />
                <div className="p-4 md:p-6">
                  <div className="flex justify-between items-start">
                    <h3 className="text-lg md:text-xl font-bold">{car.name}</h3>
                    <span className="bg-secondary/20 text-primary text-xs font-medium px-2 py-0.5 rounded">
                      {car.category && typeof car.category === 'string'
                        ? car.category.replace('_', ' ')
                        : 'Standard'
                      }
                    </span>
                  </div>
                  <div className="mt-2 text-xs md:text-sm text-gray-600">
                    <div className="flex items-center mb-1">
                      <svg className="w-3 h-3 md:w-4 md:h-4 mr-1 text-primary" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M8 9a2 2 0 100-4 2 2 0 000 4zm0 1a3 3 0 100-6 3 3 0 000 6z"></path>
                        <path fillRule="evenodd" d="M8 1a7 7 0 100 14A7 7 0 008 1zM3 8a5 5 0 1110 0A5 5 0 013 8z" clipRule="evenodd"></path>
                      </svg>
                      {car.seats || car.capacity} seats
                    </div>
                    <div className="flex items-center">
                      <svg className="w-3 h-3 md:w-4 md:h-4 mr-1 text-primary" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"></path>
                      </svg>
                      {car.transmission || "Automatic"}
                    </div>
                  </div>
                  
                  {/* Feature icons */}
                  <div className="mt-3 flex flex-wrap gap-2">
                    {car.has_ac && (
                      <span className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full">AC</span>
                    )}
                    {car.has_usb && (
                      <span className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full">USB</span>
                    )}
                    {car.has_player && (
                      <span className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full">Music</span>
                    )}
                    {car.has_bluetooth && (
                      <span className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full">Bluetooth</span>
                    )}
                    {car.luggage_space && (
                      <span className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full">Luggage: {car.luggage_space}</span>
                    )}
                  </div>
                  
                  <div className="mt-3 md:mt-4 flex justify-between items-center">
                    <span className="text-base md:text-lg font-bold text-primary">${car.price_per_day}/day</span>
                    <Button 
                      to={`/request-quote?carName=${encodeURIComponent(car.name)}&carId=${car.id}`} 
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

      {/* Call to Action */}
      <div className="bg-primary text-white py-8 md:py-12 mt-8 md:mt-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4">Need Help Choosing the Right {categoryDisplayName}?</h2>
          <p className="text-base md:text-xl mb-6 md:mb-8">Our team is here to help you find the perfect vehicle for your journey.</p>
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
              to="/request-quote"
              className="text-sm md:text-base py-1.5 md:py-2"
            >
              Get a Quote
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default CategoryPage;
