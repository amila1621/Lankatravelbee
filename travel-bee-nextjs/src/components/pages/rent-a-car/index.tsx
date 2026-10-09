'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Button from '@/components/common/Button';
import Breadcrumb from '@/components/common/Breadcrumb';
import CarCard from '@/components/cars/CarCard';

export const CarRentals = () => {
  const [cars, setCars] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch cars data from API
    const fetchCars = async () => {
      try {
        const response = await fetch('/api/cars');
        const data = await response.json();
        setCars(data.cars || []);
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

  return (
    <>


      <div className="min-h-screen bg-gray-50">
        {/* Hero Section with Breadcrumb */}
        <div className="bg-gradient-to-r from-primary to-primary/80 text-white">
          <div className="container mx-auto rounded-lg px-4 py-8 md:py-12">
            <Breadcrumb />
            <h1 className="text-3xl md:text-4xl font-bold mt-4">Car Hire with Driver in Sri Lanka</h1>
            <p className="mt-2 text-lime-100 text-lg">Private driver hire, car rental with driver, and island-wide transfers — based in Negombo.</p>
          </div>
        </div>

        {/* Car Listings */}
        <div className="container mx-auto px-4 py-4 md:py-8">
          <div className="flex justify-between items-center mb-4 md:mb-6">
            <h2 className="text-xl md:text-2xl font-bold">Available Vehicles ({cars.length})</h2>
          </div>
          
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-10 w-10 md:h-12 md:w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : cars.length === 0 ? (
            <div className="text-center py-8 md:py-12 bg-white rounded-lg shadow-md">
              <p className="text-lg md:text-xl text-gray-600">No vehicles available at the moment.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {cars.map(car => (
                <CarCard
                  key={car.id}
                  title={car.name}
                  subtitle={car.category}
                  imageUrl={`https://lankatravelbee.com/static/uploads/${car.image_url}`}
                  linkUrl={`/car/${car.id}`}
                  seats={car.seats}
                  transmission={car.transmission}
                  features={car.features || {}}
                  isShowcase={true}
                />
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
                to="/request-quote"
                className="text-sm md:text-base py-1.5 md:py-2"
              >
                Get a Free Quote
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CarRentals;