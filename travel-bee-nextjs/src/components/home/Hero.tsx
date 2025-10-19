'use client';
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const Hero = () => {
  const videoRef = useRef(null);
  const [videoError, setVideoError] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  
  const videoData = {
    videoId: 'zmjBp1CPoDk',
    title: 'Discover the Beauty of Sri Lanka',
    subtitle: 'Unforgettable experiences in paradise'
  };

  // Handle video load success
  const handleVideoLoad = () => {
    setVideoLoaded(true);
    setVideoError(false);
  };

  // Handle video load error
  const handleVideoError = () => {
    setVideoError(true);
    setVideoLoaded(false);
  };

  return (
    <div className="relative h-[100svh] w-full overflow-hidden">
      {/* Fallback background image */}
      <div className="absolute inset-0 h-full w-full bg-cover bg-center bg-gray-900"
           style={{ 
             backgroundImage: videoError ? "url('/images/hero-fallback.jpg')" : 'none',
             opacity: videoError ? 1 : 0
           }}>
      </div>

      {/* Video background */}
      {!videoError && (
        <div className="absolute inset-0 h-full w-full">
          <iframe
            ref={videoRef}
            src={`https://www.youtube.com/embed/${videoData.videoId}?autoplay=1&mute=1&loop=1&playlist=${videoData.videoId}&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&disablekb=1&fs=0&cc_load_policy=0&playsinline=1&enablejsapi=1&origin=${typeof window !== 'undefined' ? window.location.origin : ''}`}
            className="absolute top-1/2 left-1/2 w-[100vw] h-[56.25vw] min-h-[100vh] min-w-[177.77vh] transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            title="Sri Lanka Travel Background Video"
            onLoad={handleVideoLoad}
            onError={handleVideoError}
          />
        </div>
      )}

      {/* Loading indicator */}
      {!videoLoaded && !videoError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900">
          <div className="text-white text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-white mx-auto mb-4"></div>
            <p>Loading video...</p>
          </div>
        </div>
      )}
      
      {/* Enhanced gradient overlay - made slightly more opaque for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/30 md:bg-black/20" />
      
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
          
          {/* CTA Buttons with enhanced styling */}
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
          Video courtesy: srilanka.travel
        </a>
      </div>
      
      {/* Enhanced slide indicators for mobile - moved up since scroll indicator is removed */}
      <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-3 z-10">
      </div>
    </div>
  );
};

export default Hero;