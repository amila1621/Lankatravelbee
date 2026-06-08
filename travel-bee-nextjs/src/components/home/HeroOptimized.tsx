'use client';
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const HeroOptimized = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  
  const heroData = {
    title: 'Discover the Beauty of Sri Lanka',
    subtitle: 'Unforgettable experiences in paradise',
    images: [
      {
        src: '/images/blog-inner.avif',
        alt: 'Beautiful landscapes of Sri Lanka'
      },
      {
        src: '/images/car-inner.webp',
        alt: 'Travel adventures in Sri Lanka'
      },
      {
        src: '/images/sasha-set-GURzQwO8Li0-unsplash.jpg',
        alt: 'Scenic beauty of Sri Lanka'
      },
      {
        src: '/images/Srilankan-elephants.avif',
        alt: 'Wildlife safari adventures'
      }
    ]
  };

  // Auto-slide — pauses when hero is off-screen (saves CPU + paint)
  useEffect(() => {
    const start = () => {
      intervalRef.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % heroData.images.length);
      }, 5000);
    };
    const stop = () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };

    const observer = new IntersectionObserver(
      ([entry]) => { entry.isIntersecting ? start() : stop(); },
      { threshold: 0.1 }
    );
    if (containerRef.current) observer.observe(containerRef.current);

    return () => { stop(); observer.disconnect(); };
  }, [heroData.images.length]);

  // Manual slide navigation
  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % heroData.images.length);
      }, 5000);
    }
  };

  const nextSlide = () => {
    goToSlide((currentSlide + 1) % heroData.images.length);
  };

  const prevSlide = () => {
    goToSlide((currentSlide - 1 + heroData.images.length) % heroData.images.length);
  };

  return (
    <div ref={containerRef} className="relative h-[100svh] w-full overflow-hidden">
      {/* Image Slider */}
      <div className="absolute inset-0 h-full w-full">
        {heroData.images.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="100vw"
              priority={index === 0}
              className="object-cover object-center"
              onLoad={() => index === 0 && setIsLoaded(true)}
            />
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-all duration-300 backdrop-blur-sm"
        aria-label="Previous slide"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-all duration-300 backdrop-blur-sm"
        aria-label="Next slide"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
      
      {/* Enhanced gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/30 md:bg-black/20" />
      
      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center text-center px-4 pb-20 md:pb-0">
        <div className="max-w-4xl">
          <span
            className="hero-fade-up inline-block text-white/90 uppercase tracking-[0.2em] text-sm md:text-base mb-4 font-medium"
          >
            Welcome to Sri Lanka
          </span>
          <h1
            className="hero-fade-up text-4xl sm:text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-white/80 mb-4 md:mb-6 leading-tight tracking-tight"
            style={{ animationDelay: '0.1s' }}
          >
            {heroData.title}
          </h1>
          <p
            className="hero-fade-up text-lg sm:text-xl md:text-2xl text-white/90 mb-6 md:mb-8 font-light tracking-wide"
            style={{ animationDelay: '0.2s' }}
          >
            {heroData.subtitle}
          </p>
          <p
            className="hero-fade-in text-base md:text-lg text-white/80 mb-10 md:mb-12 font-light tracking-wider"
            style={{ animationDelay: '0.4s' }}
          >
            Crafting Unforgettable Journeys Since 2020
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 px-4 sm:px-0">
            <Link
              href="/tour-packages"
              className="group bg-lime-600 hover:bg-lime-700 active:bg-lime-800 text-white font-medium py-4 sm:py-3.5 px-8 rounded-xl sm:rounded-full transition-all shadow-md hover:shadow-lg text-lg tracking-wide w-full sm:w-auto"
            >
              Explore Tours
              <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <Link
              href="/request-quote"
              className="group bg-white/10 backdrop-blur hover:bg-white/20 active:bg-white/30 text-white font-medium py-4 sm:py-3.5 px-8 rounded-xl sm:rounded-full border-2 border-white/30 hover:border-white/50 transition-all shadow-md hover:shadow-lg text-lg tracking-wide w-full sm:w-auto"
            >
              Get Custom Free Quote
              <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Image Attribution */}
      {/* <div className="absolute bottom-20 right-4 z-10">
        <div className="text-white/70 text-xs sm:text-sm font-light tracking-wide backdrop-blur-sm bg-black/20 px-3 py-1.5 rounded-full">
          Images courtesy: Sri Lanka Tourism
        </div>
      </div>
       */}
      {/* Slide Indicators */}
      <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-3 z-10">
        {heroData.images.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-white scale-110' 
                : 'bg-white/50 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroOptimized;
