import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      image: '/src/assets/images/Srilankan-elephants.avif',
      title: 'Discover the Beauty of Sri Lanka',
      subtitle: 'Pristine beaches and coastal wonders'
    },
    {
      image: '/src/assets/images/sasha-set-GURzQwO8Li0-unsplash.jpg',
      title: 'Experience Rich Culture',
      subtitle: 'Ancient temples and historical sites'
    },
    {
      image: '/src/assets/images/egle-sidaraviciute-pv-2hRmoJRU-unsplash.jpg',
      title: 'Explore Natural Wonders',
      subtitle: 'Wildlife safaris and breathtaking landscapes'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Slide background images */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ease-in-out bg-cover bg-center ${
            currentSlide === index ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ backgroundImage: `url(${slide.image})` }}
        />
      ))}
      
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-40" />
      
      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center text-center px-4">
        <div className="max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 transition-all duration-1000">
            {slides[currentSlide].title}
          </h1>
          <p className="text-xl md:text-2xl text-white mb-8">
            {slides[currentSlide].subtitle}
          </p>
          <p className="text-lg text-white mb-10">
            Tailored Travel Experiences Since 2020
          </p>
          
          {/* Search bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="flex bg-white rounded-full overflow-hidden shadow-lg">
              <input
                type="text"
                placeholder="Search for destinations, tours, activities..."
                className="w-full px-6 py-4 outline-none text-gray-700"
              />
              <button className="bg-lime-600 text-white px-6 hover:bg-lime-700 transition-colors">
                Search
              </button>
            </div>
          </div>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/tour-packages"
              className="bg-lime-700 hover:bg-lime-700 text-white font-semibold py-3 px-8 rounded-full transition-colors shadow-md"
            >
              Explore Tours
            </Link>
            <Link
              to="/request-quote"
              className="bg-transparent hover:bg-white/10 text-white font-semibold py-3 px-8 rounded-full border-2 border-white transition-colors shadow-md"
            >
              Get Custom Quote
            </Link>
          </div>
        </div>
      </div>
      
      {/* Slide indicators */}
      <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-2 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full ${
              currentSlide === index ? 'bg-white' : 'bg-white/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;  