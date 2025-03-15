import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Car, Bus, Truck } from 'lucide-react';

const vehicleCategories = [
  {
    id: 1,
    name: 'Cars',
    icon: Car,
    description: 'Comfortable cars for small groups and families',
    slug: 'car',
    bgImage: '/images/cars/regular-car.jpg'  // Add your image paths
  },
  {
    id: 2,
    name: 'Luxury Cars',
    icon: Car,
    description: 'Premium vehicles for a luxurious experience',
    slug: 'luxury-car',
    bgImage: '/images/cars/luxury-car.jpg'
  },
  {
    id: 3,
    name: 'Vans',
    icon: Truck,
    description: 'Spacious vans for larger groups',
    slug: 'van',
    bgImage: '/images/cars/van.jpg'
  },
  {
    id: 4,
    name: 'Buses',
    icon: Bus,
    description: 'Buses for large groups and tours',
    slug: 'bus',
    bgImage: '/images/cars/bus.jpg'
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
                    <div className="relative bg-cover bg-center rounded-xl p-4 shadow-sm flex items-center space-x-4 overflow-hidden"
                         style={{ backgroundImage: `url(${category.bgImage})` }}>
                      {/* Add overlay */}
                      <div className="absolute inset-0 bg-black/50"></div>
                      {/* Existing content with updated text colors */}
                      <div className="relative z-10 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center flex-shrink-0">
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <div className="relative z-10 flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-white truncate">
                          {category.name}
                        </h3>
                        <p className="text-gray-200 text-sm line-clamp-2">
                          {category.description}
                        </p>
                      </div>
                      <div className="relative z-10 text-white">→</div>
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
                <div className="relative bg-cover bg-center rounded-xl p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 overflow-hidden"
                     style={{ backgroundImage: `url(${category.bgImage})` }}>
                  {/* Add overlay */}
                  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition-colors"></div>
                  {/* Existing content with updated text colors */}
                  <div className="relative z-10 w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-4 mx-auto group-hover:bg-white/30 transition-colors">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="relative z-10 text-xl font-semibold text-white text-center mb-2">
                    {category.name}
                  </h3>
                  <p className="relative z-10 text-gray-200 text-center text-sm">
                    {category.description}
                  </p>
                  <div className="relative z-10 mt-4 text-center">
                    <span className="text-white text-sm font-medium group-hover:underline">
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