'use client';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Tour {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  image?: string;
  duration?: string;
  price?: number;
  category?: string;
  subcategory?: string;
}

interface ModernTourHeroProps {
  tour: Tour;
  images?: string[];
  onQuoteRequest?: () => void;
  onSave?: () => void;
  onShare?: () => void;
}

const ModernTourHero: React.FC<ModernTourHeroProps> = ({
  tour,
  images = [],
  onQuoteRequest,
  onSave,
  onShare
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const displayImages = images.length > 0 ? images : [tour.image || '/images/default_tour_image.jpg'];

  useEffect(() => {
    if (displayImages.length > 1) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % displayImages.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [displayImages.length]);

  const handleSave = () => {
    setIsSaved(!isSaved);
    if (onSave) onSave();
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: tour.title,
          text: tour.subtitle || tour.description.substring(0, 100),
          url: window.location.href
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      // Show toast notification
    }
    if (onShare) onShare();
  };

  return (
    <>
      <div className="relative h-[70vh] md:h-[80vh] overflow-hidden">
        {/* Background Image Gallery */}
        <div className="absolute inset-0">
          {displayImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ 
                opacity: index === currentImageIndex ? 1 : 0,
                scale: index === currentImageIndex ? 1 : 1.1
              }}
              transition={{ duration: 1, ease: 'easeInOut' }}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url('${image}')` }}
            />
          ))}
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/60" />
        </div>

        {/* Gallery Navigation */}
        {displayImages.length > 1 && (
          <>
            <button
              onClick={() => setCurrentImageIndex((prev) => 
                prev === 0 ? displayImages.length - 1 : prev - 1
              )}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 glass-effect hover:bg-white/20 text-white p-3 rounded-full transition-all duration-300 hover-lift focus-visible-ring"
              aria-label="Previous image"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <button
              onClick={() => setCurrentImageIndex((prev) => 
                (prev + 1) % displayImages.length
              )}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 glass-effect hover:bg-white/20 text-white p-3 rounded-full transition-all duration-300 hover-lift focus-visible-ring"
              aria-label="Next image"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            
            {/* Image Indicators */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
              {displayImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentImageIndex ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/75'
                  }`}
                  aria-label={`Go to image ${index + 1}`}
                />
              ))}
            </div>
          </>
        )}

        {/* Quick Actions */}
        <div className="absolute top-6 right-6 flex gap-2 z-20">
          <button
            onClick={handleSave}
            className={`glass-effect hover:bg-white/20 p-3 rounded-full transition-all duration-300 hover-lift focus-visible-ring ${
              isSaved ? 'text-red-400' : 'text-white'
            }`}
            aria-label={isSaved ? 'Remove from saved' : 'Save tour'}
          >
            <svg className="w-5 h-5" fill={isSaved ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
          
          <button
            onClick={handleShare}
            className="glass-effect hover:bg-white/20 text-white p-3 rounded-full transition-all duration-300 hover-lift focus-visible-ring"
            aria-label="Share tour"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
            </svg>
          </button>
        </div>

        {/* Gallery View Button */}
        {displayImages.length > 1 && (
          <button
            onClick={() => setIsImageModalOpen(true)}
            className="absolute bottom-6 right-6 glass-effect hover:bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover-lift focus-visible-ring z-20"
          >
            View All Photos ({displayImages.length})
          </button>
        )}

        {/* Hero Content */}
        <div className="absolute inset-0 flex items-end z-10">
          <div className="container mx-auto px-4 pb-12">
            <div className="grid lg:grid-cols-2 gap-8 items-end">
              {/* Main Content */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-white"
              >
                {/* Category Badge */}
                {tour.category && (
                  <motion.span
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="inline-block px-3 py-1 text-sm font-medium bg-primary/80 text-white rounded-full mb-4 backdrop-blur"
                  >
                    {tour.category}
                  </motion.span>
                )}

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-shadow-lg leading-tight"
                >
                  {tour.title}
                </motion.h1>

                {tour.subtitle && (
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-lg md:text-xl text-white/90 mb-6 text-shadow-sm"
                  >
                    {tour.subtitle}
                  </motion.p>
                )}

                {/* Quick Stats */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-wrap items-center gap-4 mb-8"
                >
                  {tour.duration && (
                    <div className="flex items-center gap-2 glass-effect px-3 py-1 rounded-full">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-sm font-medium">{tour.duration}</span>
                    </div>
                  )}
                  
                  <div className="flex items-center gap-2 glass-effect px-3 py-1 rounded-full">
                    <div className="flex text-yellow-400">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <svg key={star} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-sm font-medium">4.9 (124 reviews)</span>
                  </div>
                </motion.div>

                {/* Mobile CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="md:hidden"
                >
                  <button
                    onClick={onQuoteRequest}
                    className="btn-primary w-full animate-pulse-glow"
                  >
                    Get Free Quote
                    <span className="ml-2">→</span>
                  </button>
                </motion.div>
              </motion.div>

              {/* Floating Info Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="hidden lg:block"
              >
                <div className="glass-effect rounded-2xl p-6 max-w-sm ml-auto border border-white/20">
                  {tour.price && (
                    <div className="mb-4">
                      <div className="text-3xl font-bold text-white mb-1">
                        ${tour.price}
                        <span className="text-lg font-normal text-white/80 ml-1">/ person</span>
                      </div>
                      <div className="text-sm text-white/70">Starting price</div>
                    </div>
                  )}

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-white/80">Duration</span>
                      <span className="text-white font-medium">{tour.duration || 'Flexible'}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/80">Group Size</span>
                      <span className="text-white font-medium">2-15 people</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/80">Language</span>
                      <span className="text-white font-medium">English</span>
                    </div>
                  </div>

                  <button
                    onClick={onQuoteRequest}
                    className="btn-glass w-full mb-3"
                  >
                    Request Free Quote
                    <span className="ml-2">→</span>
                  </button>

                  <div className="text-center text-xs text-white/60">
                    Free cancellation up to 24 hours before
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      <AnimatePresence>
        {isImageModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setIsImageModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsImageModalOpen(false)}
                className="absolute top-4 right-4 z-10 text-white bg-black/50 rounded-full p-2 hover:bg-black/70 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-[80vh] overflow-y-auto">
                {displayImages.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`${tour.title} - Image ${index + 1}`}
                    className="w-full h-48 object-cover rounded-lg hover:scale-105 transition-transform cursor-pointer"
                    onClick={() => setCurrentImageIndex(index)}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ModernTourHero;