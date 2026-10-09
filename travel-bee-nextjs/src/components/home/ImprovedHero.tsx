'use client';
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const YouTubeBackground = ({ videoId, onLoad, onError }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const iframeRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isLoaded) {
        onError();
      }
    }, 10000); // 10 second timeout

    return () => clearTimeout(timer);
  }, [isLoaded, onError]);

  const handleLoad = () => {
    setIsLoaded(true);
    onLoad();
  };

  const handleError = () => {
    onError();
  };

  return (
    <iframe
      ref={iframeRef}
      src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&disablekb=1&fs=0&cc_load_policy=0&playsinline=1&enablejsapi=1&origin=${typeof window !== 'undefined' ? window.location.origin : ''}&start=0`}
      className="absolute top-1/2 left-1/2 w-[100vw] h-[56.25vw] min-h-[100vh] min-w-[177.77vh] transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
      title="Sri Lanka Travel Background Video"
      onLoad={handleLoad}
      onError={handleError}
    />
  );
};

const ImprovedHero = () => {
  const [videoError, setVideoError] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [showFallback, setShowFallback] = useState(false);
  
  const videoData = {
    videoId: 'zmjBp1CPoDk',
    title: 'Discover the Beauty of Sri Lanka',
    subtitle: 'Unforgettable experiences in paradise'
  };

  // Fallback images for better performance
  const fallbackImages = [
    '/images/hero-beach.jpg',
    '/images/hero-culture.jpg', 
    '/images/hero-nature.jpg',
    '/images/default_tour_image.jpg'
  ];

  useEffect(() => {
    // Check if user prefers reduced motion or has slow connection
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const slowConnection = navigator.connection && navigator.connection.effectiveType === 'slow-2g';
    
    if (prefersReducedMotion || slowConnection) {
      setShowFallback(true);
      setVideoError(true);
    }
  }, []);

  const handleVideoLoad = () => {
    setVideoLoaded(true);
    setVideoError(false);
  };

  const handleVideoError = () => {
    setVideoError(true);
    setVideoLoaded(false);
    setShowFallback(true);
  };

  return (
    <div className="relative h-[100svh] w-full overflow-hidden">
      {/* Fallback background image */}
      <div 
        className={`absolute inset-0 h-full w-full bg-cover bg-center transition-opacity duration-1000 ${
          showFallback ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ 
          backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url('${fallbackImages[0]}')`
        }}
      />

      {/* Video background */}
      {!videoError && !showFallback && (
        <div className="absolute inset-0 h-full w-full">
          <YouTubeBackground
            videoId={videoData.videoId}
            onLoad={handleVideoLoad}
            onError={handleVideoError}
          />
        </div>
      )}

      {/* Loading indicator */}
      {!videoLoaded && !videoError && !showFallback && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="text-white text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
            <p className="text-sm">Loading video...</p>
          </div>
        </div>
      )}
      
      {/* Enhanced gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
      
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
            {videoData.title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg sm:text-xl md:text-2xl text-white/90 mb-6 md:mb-8 font-light tracking-wide"
          >
            {videoData.subtitle}
          </motion.p>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-base md:text-lg text-white/80 mb-10 md:mb-12 font-light tracking-wider"
          >
            Crafting Unforgettable Journeys Since 2020
          </motion.p>
          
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
      
      {/* Video Courtesy Attribution */}
      <div className="absolute bottom-20 right-4 z-10">
        <a
          href="https://www.srilanka.travel/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/70 hover:text-white/90 text-xs sm:text-sm font-light tracking-wide transition-colors duration-300 backdrop-blur-sm bg-black/20 px-3 py-1.5 rounded-full"
        >
          {videoError ? 'Images' : 'Video'} courtesy: srilanka.travel
        </a>
      </div>

      {/* Retry button if video fails */}
      {videoError && !showFallback && (
        <div className="absolute bottom-32 right-4 z-10">
          <button
            onClick={() => {
              setVideoError(false);
              setVideoLoaded(false);
              setShowFallback(false);
            }}
            className="text-white/70 hover:text-white/90 text-xs sm:text-sm font-light tracking-wide transition-colors duration-300 backdrop-blur-sm bg-black/20 px-3 py-1.5 rounded-full"
          >
            Retry Video
          </button>
        </div>
      )}
    </div>
  );
};

export default ImprovedHero;
