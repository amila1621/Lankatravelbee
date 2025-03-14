import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Car, Bus, Truck } from 'lucide-react';

const vehicleCategories = [
  {
    id: 1,
    name: 'Cars',
    icon: Car,
    description: 'Comfortable cars for small groups and families',
    slug: 'car'
  },
  {
    id: 2,
    name: 'Luxury Cars',
    icon: Car,
    description: 'Premium vehicles for a luxurious experience',
    slug: 'luxury-car'
  },
  {
    id: 3,
    name: 'Vans',
    icon: Truck,
    description: 'Spacious vans for larger groups',
    slug: 'van'
  },
  {
    id: 4,
    name: 'Buses',
    icon: Bus,
    description: 'Buses for large groups and tours',
    slug: 'bus'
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
                    <div className="bg-white rounded-xl p-4 shadow-sm flex items-center space-x-4">
                      <div className="w-12 h-12 bg-lime-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <IconComponent className="w-6 h-6 text-lime-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-gray-800 truncate">
                          {category.name}
                        </h3>
                        <p className="text-gray-600 text-sm line-clamp-2">
                          {category.description}
                        </p>
                      </div>
                      <div className="text-lime-600">→</div>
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
                <div className="bg-white rounded-xl p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  <div className="w-16 h-16 bg-lime-100 rounded-full flex items-center justify-center mb-4 mx-auto group-hover:bg-lime-200 transition-colors">
                    <IconComponent className="w-8 h-8 text-lime-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 text-center mb-2">
                    {category.name}
                  </h3>
                  <p className="text-gray-600 text-center text-sm">
                    {category.description}
                  </p>
                  <div className="mt-4 text-center">
                    <span className="text-lime-600 text-sm font-medium group-hover:underline">
                      View Vehicles →
                    </span>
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