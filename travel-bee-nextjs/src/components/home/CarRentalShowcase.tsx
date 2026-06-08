'use client';
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { CarIcon as Car, BusIcon as Bus, TruckIcon as Truck, ChevronLeftIcon as ChevronLeft, ChevronRightIcon as ChevronRight } from '@/utils/optimizedIcons';
import { CarService } from '@/lib/car';
import { trackCarRentalInteraction } from '@/utils/gtm';
import CarCard from '@/components/cars/CarCard';

// Category definitions for filtering and icons
const vehicleCategories = [
  {
    id: 1,
    name: 'Cars',
    icon: Car,
    description: 'Comfortable cars for small groups and families',
    slug: 'Car',
    bgImage: '/public/images/cars/car.webp'
  },
  {
    id: 2,
    name: 'Luxury Cars',
    icon: Car,
    description: 'Premium vehicles for a luxurious experience',
    slug: 'Luxury_Car',
    bgImage: '/public/images/cars/Luxury_Cars.avif'
  },
  {
    id: 3,
    name: 'Vans',
    icon: Truck,
    description: 'Spacious vans for larger groups',
    slug: 'Van',
    bgImage: '/public/images/cars/van.webp'
  },
  {
    id: 4,
    name: 'Buses',
    icon: Bus,
    description: 'Buses for large groups and tours',
    slug: 'Bus',
    bgImage: '/public/images/cars/bus.avif'
  }
];

interface Vehicle {
  id: string | number;
  name: string;
  category: string;
  image_url?: string;
  description?: string;
  seats?: number;
  transmission?: string;
  features?: Record<string, any>;
  price_per_day?: number;
}

const CarRentalShowcase = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Fetch vehicles from API and sort to prioritize cars
  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        setLoading(true);
        // Fetch all vehicles without category filtering
        const response = await CarService.getAllCars({ featured: true, limit: 12 });
        
        if (response && response.cars && response.cars.length > 0) {
          // Sort the vehicles to put cars first
          const sortedVehicles = [...response.cars].sort((a, b) => {
            // If a is a Car and b is not, a comes first
            if (a.category === 'Car' && b.category !== 'Car') return -1;
            // If b is a Car and a is not, b comes first
            if (b.category === 'Car' && a.category !== 'Car') return 1;
            // If both are Cars or both are not Cars, maintain their original order
            return 0;
          });
          
          setVehicles(sortedVehicles);
        } else {
          setVehicles([]);
        }
      } catch (err) {
        console.error('Error fetching vehicles:', err);
        setError('Failed to load vehicles. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchVehicles();

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  // Set up auto-scroll
  useEffect(() => {
    if (vehicles.length > 0 && !loading) {
      startAutoScroll();
    }
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [vehicles, loading]);

  const startAutoScroll = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    
    intervalRef.current = setInterval(() => {
      goToSlide((activeIndex + 1) % vehicles.length);
    }, 5000); // Change slide every 5 seconds
  };

  const pauseAutoScroll = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  const resumeAutoScroll = () => {
    startAutoScroll();
  };

  const goToSlide = (index: number) => {
    setActiveIndex(index);
    if (sliderRef.current) {
      const slideWidth = sliderRef.current.clientWidth;
      sliderRef.current.scrollLeft = index * slideWidth;
    }
  };

  const handleVehicleClick = (vehicle: Vehicle) => {
    trackCarRentalInteraction(
      vehicle.id,
      vehicle.name,
      'view'
    );
  };

  const getCategoryIcon = (category: string): React.ElementType => {
    switch(category) {
      case 'Car': return Car;
      case 'Luxury_Car': return Car;
      case 'Van': return Truck;
      case 'Bus': return Bus;
      default: return Car;
    }
  };

  // Fallback content when no vehicles are available
  const renderFallbackContent = () => {
    return (
      <>
        {/* Mobile View for Categories */}
        <div className="md:hidden">
          <div 
            ref={sliderRef}
            className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide -mx-4"
          >
            {vehicleCategories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <div 
                  key={category.id}
                  className="snap-start w-[80vw] flex-shrink-0 px-4"
                >
                  <Link href={`/car-rentals?category=${category.slug}`}>
                    <div className="rounded-xl overflow-hidden shadow-sm bg-white">
                      {/* Image on top */}
                      <div 
                        className="h-48 bg-cover bg-center" 
                        style={{ backgroundImage: `url(${category.bgImage})` }}
                      />
                      {/* Content on bottom */}
                      <div className="p-4">
                        <div className="flex items-center mb-2">
                          <div className="w-8 h-8 bg-lime-100 rounded-full flex items-center justify-center mr-2">
                            <IconComponent className="w-5 h-5 text-lime-600" />
                          </div>
                          <h3 className="text-lg font-semibold text-gray-800">
                            {category.name}
                          </h3>
                        </div>
                        <p className="text-gray-600 text-sm mb-3">
                          {category.description}
                        </p>
                        <div className="text-lime-600 text-sm font-medium">
                          View Details →
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
          
          {/* Pagination dots for mobile */}
          <div className="flex justify-center mt-4 space-x-2">
            {vehicleCategories.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === activeIndex 
                    ? 'bg-lime-600 w-4' 
                    : 'bg-lime-200'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop View for Categories */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {vehicleCategories.map((category) => {
            const IconComponent = category.icon;
            return (
              <Link 
                key={category.id}
                href={`/car-rentals?category=${category.slug}`}
                className="group"
              >
                <div className="rounded-xl overflow-hidden shadow-md bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  {/* Image on top */}
                  <div 
                    className="h-52 bg-cover bg-center" 
                    style={{ backgroundImage: `url(${category.bgImage})` }}
                  />
                  {/* Content on bottom */}
                  <div className="p-5">
                    <div className="flex items-center mb-3">
                      <div className="w-10 h-10 bg-lime-100 rounded-full flex items-center justify-center mr-3 group-hover:bg-lime-200 transition-colors">
                        <IconComponent className="w-6 h-6 text-lime-600" />
                      </div>
                      <h3 className="text-xl font-semibold text-gray-800">
                        {category.name}
                      </h3>
                    </div>
                    <p className="text-gray-600 mb-4">
                      {category.description}
                    </p>
                    <div className="text-lime-600 font-medium group-hover:underline">
                      View Vehicles →
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </>
    );
  };

  // Format vehicle data for the CarCard component
  // Define interfaces for the CarCard props and formatting
  interface FormattedVehicleCard {
    title: string;
    subtitle: string;
    imageUrl: string;
    linkUrl: string;
    details: string;
    seats: number;
    transmission: string;
    features: Record<string, any>;
    price_per_day: number; // Make this required to match CarCard's props
    isShowcase: boolean;
  }

  const formatVehicleForCard = (vehicle: Vehicle): FormattedVehicleCard => {
    return {
      title: vehicle.name,
      subtitle: vehicle.category, // Make sure this is set correctly to identify 'Car' category
      imageUrl: vehicle.image_url
        ? `https://lankatravelbee.com/static/uploads/${vehicle.image_url}`
        : '/public/images/cars/car.webp',
      linkUrl: `/car-rentals/${vehicle.id}`,
      details: vehicle.description || `${vehicle.category} for comfortable travel`,
      seats: vehicle.seats || 4,
      transmission: vehicle.transmission || 'Automatic',
      features: vehicle.features || {},
      price_per_day: vehicle.price_per_day || 0, // Provide a default value of 0
      isShowcase: true  // Add this to indicate it's being used in the showcase
    };
  };

  // Handle tracking click events
  // Define interface for the vehicle click handler parameter
  interface VehicleClickParams {
    id: string | number;
    name: string;
    category: string;
    [key: string]: any; // For other potential properties
  }

  const handleCardClick = (vehicle: VehicleClickParams): void => {
    trackCarRentalInteraction(
      vehicle.id,
      vehicle.name,
      'view'
    );
  };

  // Update the section title to be about vehicles, not categories
  return (
    <section className="py-16 px-4 bg-lime-50">
      <div className="container mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 tracking-tight">Our Featured Vehicles</h2>
          <p className="text-gray-600 font-light w-3/4 mx-auto mt-4">
            Explore our selection of well-maintained vehicles, each accompanied by a professional, English-speaking driver. From economical cars to luxury vehicles, we have the perfect option for your Sri Lanka journey.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-lime-600"></div>
          </div>
        ) : error ? (
          <div className="text-center py-8">
            <p className="text-red-500">{error}</p>
            {renderFallbackContent()}
          </div>
        ) : vehicles.length === 0 ? (
          renderFallbackContent()
        ) : (
          <>
            {/* Mobile Slider */}
            <div className="md:hidden relative">
              {/* Mobile slider container with snap scroll */}
              <div 
                className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide"
                ref={sliderRef}
                style={{ scrollBehavior: 'smooth' }}
                onTouchStart={pauseAutoScroll}
                onTouchEnd={resumeAutoScroll}
              >
                {vehicles.map((vehicle, index) => (
                  <div 
                    key={vehicle.id}
                    className="flex-shrink-0 w-full snap-center"
                    onClick={() => handleCardClick(vehicle)}
                  >
                    <CarCard {...formatVehicleForCard(vehicle)} />
                  </div>
                ))}
              </div>
              
              {/* Mobile navigation dots */}
              <div className="flex justify-center mt-4 space-x-2">
                {vehicles.map((_, index) => (
                  <button
                    key={index}
                    className={`w-2 h-2 rounded-full transition-all duration-300 focus:outline-none ${
                      index === activeIndex 
                        ? 'bg-lime-600 w-4' 
                        : 'bg-lime-200'
                    }`}
                    onClick={() => {
                      pauseAutoScroll();
                      goToSlide(index);
                      setTimeout(resumeAutoScroll, 5000);
                    }}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Desktop Slider */}
            <div className="hidden md:block relative max-w-6xl mx-auto">
              {/* Desktop slider with CSS grid for better control */}
              <div className="relative overflow-hidden pb-8" onMouseEnter={pauseAutoScroll} onMouseLeave={resumeAutoScroll}>
                {/* Navigation buttons */}
                <button 
                  onClick={() => {
                    pauseAutoScroll();
                    const newIndex = activeIndex === 0 ? vehicles.length - 1 : activeIndex - 1;
                    goToSlide(newIndex);
                    setTimeout(resumeAutoScroll, 5000);
                  }}
                  className="absolute left-0 top-1/2 transform -translate-y-1/2 -ml-4 z-10 bg-white p-2 rounded-full shadow-md hover:bg-lime-50 transition-colors focus:outline-none"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-6 h-6 text-lime-700" />
                </button>
                
                <button 
                  onClick={() => {
                    pauseAutoScroll();
                    const newIndex = (activeIndex + 1) % vehicles.length;
                    goToSlide(newIndex);
                    setTimeout(resumeAutoScroll, 5000);
                  }}
                  className="absolute right-0 top-1/2 transform -translate-y-1/2 -mr-4 z-10 bg-white p-2 rounded-full shadow-md hover:bg-lime-50 transition-colors focus:outline-none"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-6 h-6 text-lime-700" />
                </button>
                
                {/* Slides */}
                <div className="grid grid-cols-3 gap-6">
                  {vehicles.map((vehicle, index) => {
                    // Only show the active slide and the next two
                    const isVisible = 
                      index === activeIndex || 
                      index === (activeIndex + 1) % vehicles.length || 
                      index === (activeIndex + 2) % vehicles.length;
                    
                    if (!isVisible) return null;
                    
                    return (
                      <div 
                        key={vehicle.id}
                        className="px-2"
                        onClick={() => handleCardClick(vehicle)}
                      >
                        <CarCard {...formatVehicleForCard(vehicle)} />
                      </div>
                    );
                  })}
                </div>
              </div>
              
              {/* Desktop pagination dots */}
              <div className="flex justify-center mt-2 space-x-2">
                {vehicles.map((_, index) => (
                  <button
                    key={index}
                    className={`w-2 h-2 rounded-full transition-all duration-300 focus:outline-none ${
                      (index === activeIndex || 
                       index === (activeIndex + 1) % vehicles.length || 
                       index === (activeIndex + 2) % vehicles.length)
                        ? 'bg-lime-600' 
                        : 'bg-lime-200'
                    } ${index === activeIndex ? 'w-4' : ''}`}
                    onClick={() => {
                      pauseAutoScroll();
                      goToSlide(index);
                      setTimeout(resumeAutoScroll, 5000);
                    }}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </>
        )}

        <div className="text-center mt-12">
          <Link
            href="/car-rentals"
            className="inline-block bg-lime-600 hover:bg-lime-700 text-white font-semibold py-3 px-8 rounded-full transition-colors shadow-md"
          >
            View All Vehicles
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CarRentalShowcase;