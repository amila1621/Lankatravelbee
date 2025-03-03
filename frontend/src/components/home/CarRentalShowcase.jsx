import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const CarRentalShowcase = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        setLoading(true);
        // Using the API endpoint path from your sitemap
        const response = await axios.get('/api/cars');
        setCars(response.data.cars);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching car data:', err);
        setError('Failed to load car rental options. Please try again later.');
        setLoading(false);
      }
    };

    fetchCars();
  }, []);

  // Categorize cars by their category
  const categorizedCars = cars.reduce((acc, car) => {
    if (!acc[car.category]) {
      acc[car.category] = [];
    }
    acc[car.category].push(car);
    return acc;
  }, {});

  // Create cards for each category
  const categoryCards = Object.keys(categorizedCars).map((category, index) => {
    const categoryItems = categorizedCars[category];
    const lowestPrice = Math.min(...categoryItems.map(car => car.price_per_day));
    const highestCapacity = Math.max(...categoryItems.map(car => car.seats));
    
    // Get features from the first car in the category
    const sampleCar = categoryItems[0];
    const features = [];
    
    if (sampleCar.features.ac) features.push('Air Conditioning');
    if (sampleCar.features.usb) features.push('USB Charging');
    if (sampleCar.features.bluetooth) features.push('Bluetooth');
    if (sampleCar.features.player) features.push('Media Player');
    if (sampleCar.features.luggage_space) features.push('Luggage Space');

    return {
      id: index + 1,
      name: category,
      // Use the first car's image in the category or a placeholder
      image: categoryItems[0].image_url ? `/static/uploads/${categoryItems[0].image_url}` : '/src/assets/images/car-placeholder.jpg',
      capacity: `${highestCapacity} Passengers`,
      description: `Quality ${category.toLowerCase()} vehicles for your Sri Lankan adventure.`,
      features: features.slice(0, 3), // Show up to 3 features
      startingPrice: lowestPrice
    };
  });

  if (loading) {
    return (
      <section className="py-16 px-4 bg-blue-50">
        <div className="container mx-auto text-center">
          <div className="animate-pulse">
            <div className="h-6 bg-gray-200 rounded w-3/4 mx-auto mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto mb-12"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="bg-white rounded-lg overflow-hidden shadow-lg">
                  <div className="h-48 bg-gray-300"></div>
                  <div className="p-6">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2 mb-3"></div>
                    <div className="h-3 bg-gray-200 rounded w-3/4 mb-4"></div>
                    <div className="flex gap-2 mb-4">
                      <div className="h-6 bg-gray-200 rounded w-20"></div>
                      <div className="h-6 bg-gray-200 rounded w-20"></div>
                    </div>
                    <div className="flex justify-between">
                      <div className="h-4 bg-gray-200 rounded w-24"></div>
                      <div className="h-4 bg-gray-200 rounded w-24"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-16 px-4 bg-blue-50">
        <div className="container mx-auto text-center">
          <div className="bg-red-50 p-4 rounded-lg border border-red-200 max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold text-red-700 mb-2">Unable to Load Vehicle Data</h3>
            <p className="text-red-600">{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="mt-4 bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg"
            >
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  // If no categories are found, but there's no error either
  if (categoryCards.length === 0) {
    return (
      <section className="py-16 px-4 bg-blue-50">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Explore at Your Own Pace</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Choose from our fleet of well-maintained vehicles with professional drivers to explore Sri Lanka at your convenience.
          </p>
          <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto">
            <p className="text-gray-700">We're currently updating our vehicle inventory. Please check back soon or contact us directly for vehicle availability.</p>
            <Link
              to="/contact"
              className="mt-6 inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 px-4 bg-blue-50">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Explore Sri Lanka at Your Own Pace</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Choose from our fleet of well-maintained vehicles with professional drivers to discover the beauty of Sri Lanka comfortably and conveniently.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categoryCards.map((category) => (
            <div key={category.id} className="bg-white rounded-lg overflow-hidden shadow-lg transition-transform duration-300 hover:-translate-y-2">
              <div className="h-48 overflow-hidden relative">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/src/assets/images/car-placeholder.jpg';
                  }}
                />
                <div className="absolute top-0 right-0 bg-blue-600 text-white px-3 py-1 m-2 rounded-full text-sm font-semibold">
                  {category.name}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{category.name}</h3>
                <div className="flex items-center mb-3 text-gray-600">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  <span>{category.capacity}</span>
                </div>
                
                <p className="text-gray-600 text-sm mb-4">{category.description}</p>
                
                <div className="mb-4">
                  <div className="text-gray-700 font-semibold">Key Features:</div>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {category.features.map((feature, index) => (
                      <span key={index} className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-full">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <div className="text-gray-800">
                    From <span className="font-bold text-blue-600">${category.startingPrice}</span><span className="text-sm">/day</span>
                  </div>
                  <Link 
                    to="/car-rentals" 
                    className="text-blue-600 font-medium hover:text-blue-800 transition-colors"
                  >
                    View Options
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link
            to="/car-rentals"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full transition-colors shadow-md"
          >
            View All Vehicles
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CarRentalShowcase;