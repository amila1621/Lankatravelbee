import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Car, Bus, Truck } from 'lucide-react';

const vehicleCategories = [
  {
    id: 1,
    name: 'Cars',
    icon: Car,
    description: 'Comfortable cars for small groups and families',
    slug: 'Car',
    bgImage: '/static/images/cars/car.webp'  // Updated path
  },
  {
    id: 2,
    name: 'Luxury Cars',
    icon: Car,
    description: 'Premium vehicles for a luxurious experience',
    slug: 'Luxury_Car',
    bgImage: '/static/images/cars/luxury-car.webp'  // Updated path
  },
  {
    id: 3,
    name: 'Vans',
    icon: Truck,
    description: 'Spacious vans for larger groups',
    slug: 'Van',
    bgImage: '/static/images/cars/van.webp'  // Updated path
  },
  {
    id: 4,
    name: 'Buses',
    icon: Bus,
    description: 'Buses for large groups and tours',
    slug: 'Bus',
    bgImage: '/static/images/cars/bus.jpg'  // Updated path and extension
  }
];

const CarRentalShowcase = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollContainerRef = useRef(null);

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const scrollPos = scrollContainerRef.current.scrollLeft;
      const itemWidth = scrollContainerRef.current.offsetWidth;
      const newIndex = Math.round(scrollPos / itemWidth);
      setActiveIndex(newIndex);
    }
  };

  return (
    <section className="py-16 px-4 bg-lime-50">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 tracking-tight">Our Vehicle Fleet</h2>
          <p className="text-gray-600 font-light">
            Choose from our range of vehicles with professional drivers for your journey across Sri Lanka.
          </p>
        </div>

        {/* Mobile View */}
        <div className="md:hidden">
          <div 
            ref={scrollContainerRef}
            className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide -mx-4"
            onScroll={handleScroll}
          >
            {vehicleCategories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <div 
                  key={category.id}
                  className="snap-start w-[80vw] flex-shrink-0 px-4"
                >
                  <Link to={`/car-rentals?category=${category.slug}`}>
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

        {/* Desktop View */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {vehicleCategories.map((category) => {
            const IconComponent = category.icon;
            return (
              <Link 
                key={category.id}
                to={`/car-rentals?category=${category.slug}`}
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

        <div className="text-center mt-12">
          <Link
            to="/car-rentals"
            className="inline-block bg-lime-600 hover:bg-lime-700 text-white font-semibold py-3 px-8 rounded-full transition-colors shadow-md"
          >
            View All Categories
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CarRentalShowcase;