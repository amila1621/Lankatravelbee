import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      image: '/src/assets/images/Srilankan-elephants.jpg',  // Fixed extension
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
    <div className="relative h-[100svh] w-full overflow-hidden">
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
      
      {/* Enhanced gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/70 md:bg-black/50" />
      
      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center text-center px-4 pb-20 md:pb-0">
        <div className="max-w-4xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-white/90 uppercase tracking-[0.2em] text-sm md:text-base mb-4 font-medium"
          >
            Welcome to Sri Lanka
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-white/80 mb-4 md:mb-6 leading-tight tracking-tight"
          >
            {slides[currentSlide].title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg sm:text-xl md:text-2xl text-white/90 mb-6 md:mb-8 font-light tracking-wide"
          >
            {slides[currentSlide].subtitle}
          </motion.p>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-base md:text-lg text-white/80 mb-10 md:mb-12 font-light tracking-wider"
          >
            
            Crafting Unforgettable Journeys Since 2020
          </motion.p>
          
          {/* CTA Buttons with enhanced styling */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 px-4 sm:px-0">
            <Link
              to="/tour-packages"
              className="group bg-lime-600 hover:bg-lime-700 active:bg-lime-800 text-white font-medium py-4 sm:py-3.5 px-8 rounded-xl sm:rounded-full transition-all shadow-md hover:shadow-lg text-lg tracking-wide w-full sm:w-auto"
            >
              Explore Tours
              <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <Link
              to="/request-quote"
              className="group bg-white/10 backdrop-blur hover:bg-white/20 active:bg-white/30 text-white font-medium py-4 sm:py-3.5 px-8 rounded-xl sm:rounded-full border-2 border-white/30 hover:border-white/50 transition-all shadow-md hover:shadow-lg text-lg tracking-wide w-full sm:w-auto"
            >
              Get Custom Quote
              <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Enhanced slide indicators for mobile - moved up since scroll indicator is removed */}
      <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-3 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all ${
              currentSlide === index 
                ? 'bg-white w-6 sm:w-8' 
                : 'bg-white/50 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;