import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import CarService from '@/services/car';
import Breadcrumb from '@/components/common/Breadcrumb';
import Button from '@/components/common/Button';
import { trackPageView } from '@/utils/gtm';

const CarCategoryPage = () => {
  const { category } = useParams();
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCarsByCategory = async () => {
      try {
        setLoading(true);
        const data = await CarService.getCarsByCategory(category);
        setCars(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching cars by category:', error);
        setLoading(false);
      }
    };

    fetchCarsByCategory();

    // Track page view with Google Tag Manager
    trackPageView(`/car-rentals/${category}`, `Car Rentals - ${category}`);
  }, [category]);

  return (
    <>
      <Helmet>
        <title>{`Car Rentals - ${category}`}</title>
        <meta name="description" content={`Explore our ${category} vehicles for rent in Sri Lanka.`} />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-primary to-primary/80 text-white">
          <div className="container mx-auto rounded-lg px-4 py-8 md:py-12">
            <Breadcrumb />
          </div>
        </div>

        {/* Car Listings */}
        <div className="container mx-auto px-4 py-4 md:py-8">
          <div className="flex justify-between items-center mb-4 md:mb-6">
            <h2 className="text-xl md:text-2xl font-bold">{category} Vehicles ({cars.length})</h2>
          </div>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-10 w-10 md:h-12 md:w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : cars.length === 0 ? (
            <div className="text-center py-8 md:py-12 bg-white rounded-lg shadow-md">
              <p className="text-lg md:text-xl text-gray-600">No vehicles found for this category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {cars.map(car => (
                <div key={car.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <img 
                    src={`https://lankatravelbee.com/static/uploads/${car.image_url}`}
                    alt={car.name} 
                    className="w-full h-40 md:h-48 object-cover"
                    onError={(e) => {
                      e.target.onerror = null; 
                      e.target.src = "https://placehold.co/600x400?text=Car+Image"; // Fallback image
                    }}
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
      </div>
    </>
  );
};

export default CarCategoryPage;