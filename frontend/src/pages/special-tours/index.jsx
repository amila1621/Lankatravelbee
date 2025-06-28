import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Breadcrumb from '@/components/common/Breadcrumb';
import Button from '@/components/common/Button';
import { MapPin, Clock, Star, ChevronRight } from 'lucide-react';
import SpecialExcursionService from '@/services/specialExcursion';
import { getImageUrl } from '@/utils/tourHelpers';

const SpecialTours = () => {
  const [excursions, setExcursions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Static special tours/programs data (kept for backward compatibility)
  const staticTours = [
    {
      id: 'wellness-program',
      title: 'Wellness Program',
      description: 'Rejuvenate your mind, body, and soul with our holistic wellness experiences',
      color: 'teal',
      path: '/special-tours/wellness',
      icon: '🧘‍♀️',
      type: 'static'
    },
    {
      id: 'food-tour',
      title: 'Authentic Food Tour',
      description: 'Experience the taste of Sri Lanka through a guided culinary adventure',
      color: 'lime',
      path: '/special-tours/food-tour',
      icon: '🍛',
      type: 'static'
    },
    {
      id: 'podi-ride',
      title: 'Podi Ride',
      description: 'Backpacker-friendly bus transport for exploring Sri Lanka',
      color: 'amber',
      path: '/special-tours/podi-ride',
      icon: '🚌',
      type: 'static'
    },
    {
      id: 'course-excursion',
      title: 'Course Excursion',
      description: 'Educational adventures designed for curious minds with structured learning',
      color: 'blue',
      path: '/special-tours/course-excursion',
      icon: '🎓',
      type: 'static'
    },
    
  ];

  useEffect(() => {
    const fetchExcursions = async () => {
      try {
        setLoading(true);
        const data = await SpecialExcursionService.getAllSpecialExcursions({ per_page: 50 });
        setExcursions(data.items || []);
      } catch (err) {
        console.error('Error fetching special excursions:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchExcursions();
  }, []);

  // Color mapping for static tours
  const colorClasses = {
    teal: {
      bg: 'bg-teal-500',
      gradientFrom: 'from-teal-600',
      gradientTo: 'to-teal-500',
      hover: 'hover:bg-teal-600',
      text: 'text-teal-600',
      hoverText: 'hover:text-teal-700',
      border: 'border-teal-300'
    },
    lime: {
      bg: 'bg-lime-500',
      gradientFrom: 'from-lime-600',
      gradientTo: 'to-lime-500',
      hover: 'hover:bg-lime-600',
      text: 'text-lime-600',
      hoverText: 'hover:text-lime-700',
      border: 'border-lime-300'
    },
    amber: {
      bg: 'bg-amber-500',
      gradientFrom: 'from-amber-600',
      gradientTo: 'to-amber-500',
      hover: 'hover:bg-amber-600',
      text: 'text-amber-600',
      hoverText: 'hover:text-amber-700',
      border: 'border-amber-300'
    },
    blue: {
      bg: 'bg-blue-500',
      gradientFrom: 'from-blue-600',
      gradientTo: 'to-blue-500',
      hover: 'hover:bg-blue-600',
      text: 'text-blue-600',
      hoverText: 'hover:text-blue-700',
      border: 'border-blue-300'
    },
    purple: {
      bg: 'bg-purple-500',
      gradientFrom: 'from-purple-600',
      gradientTo: 'to-purple-500',
      hover: 'hover:bg-purple-600',
      text: 'text-purple-600',
      hoverText: 'hover:text-purple-700',
      border: 'border-purple-300'
    }
  };

  return (
    <>
      <Helmet>
        <title>Special Tours & Programs - Lanka Travel Bee</title>
        <meta name="description" content="Discover our unique special tours and programs in Sri Lanka. From wellness retreats to cultural experiences, find your perfect adventure." />
        <meta name="keywords" content="special tours Sri Lanka, wellness programs, cultural experiences, unique excursions, Lanka Travel Bee" />
      </Helmet>
      
      {/* Hero Section with Breadcrumb */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-500 text-white">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <Breadcrumb />
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Special Tours & Programs</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover our unique experiences designed to showcase the best of Sri Lanka through specialized programs and services.
          </p>
        </motion.div>

        {/* Special Programs Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-16"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8">Special Programs</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {staticTours.map((tour) => (
              <Link 
                to={tour.path}
                key={tour.id}
                className={`block border rounded-2xl overflow-hidden transition-transform hover:-translate-y-1 hover:shadow-lg ${colorClasses[tour.color].border}`}
              >
                <div className={`h-32 bg-gradient-to-r ${colorClasses[tour.color].gradientFrom} ${colorClasses[tour.color].gradientTo} flex items-center justify-center`}>
                  <span className="text-4xl">{tour.icon}</span>
                </div>
                <div className="p-6">
                  <h3 className={`text-xl font-semibold mb-2 ${colorClasses[tour.color].text}`}>
                    {tour.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {tour.description}
                  </p>
                  <div className="mt-4">
                    <span className={`inline-flex items-center text-sm font-medium ${colorClasses[tour.color].hoverText}`}>
                      Learn More 
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Special Excursions Section */}
        {(loading || excursions.length > 0) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8">Special Excursions</h2>
            
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Loading special excursions...</p>
              </div>
            ) : error ? (
              <div className="text-center py-12">
                <p className="text-gray-600">Unable to load special excursions at the moment.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {excursions.map((excursion) => (
                  <motion.div
                    key={excursion.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                  >
                    <Link to={`/special-excursion/${excursion.slug}`}>
                      <div className="relative h-48 overflow-hidden">
                        {excursion.image ? (
                          <img 
                            src={getImageUrl(excursion.image)}
                            alt={excursion.title}
                            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                            onError={(e) => {
                              e.target.src = '/images/default_tour_image.jpg';
                            }}
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center">
                            <span className="text-white text-2xl">🎯</span>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                        <div className="absolute bottom-4 left-4 right-4">
                          <h3 className="text-white font-bold text-lg mb-1 line-clamp-2">
                            {excursion.title}
                          </h3>
                          {excursion.subtitle && (
                            <p className="text-white/90 text-sm line-clamp-2">
                              {excursion.subtitle}
                            </p>
                          )}
                        </div>
                      </div>
                      
                      <div className="p-6">
                        <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                          {excursion.duration && (
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              <span>{excursion.duration}</span>
                            </div>
                          )}
                          {excursion.location && (
                            <div className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              <span className="truncate">{excursion.location}</span>
                            </div>
                          )}
                          {excursion.price && (
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4" />
                              <span>${excursion.price}</span>
                            </div>
                          )}
                        </div>
                        
                        <Button 
                          variant="primary"
                          className="w-full justify-center bg-purple-600 hover:bg-purple-700"
                        >
                          View Details
                        </Button>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 text-center bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-2xl p-8"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Can't Find What You're Looking For?</h2>
          <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
            We specialize in creating custom experiences tailored to your interests. 
            Let us design the perfect Sri Lankan adventure for you.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button 
              to="/request-quote?service=custom-experience"
              variant="primary"
              className="bg-white text-purple-600 hover:bg-gray-100"
            >
              Request Custom Experience
            </Button>
            <Button 
              to="/contact"
              variant="outline"
              className="border-white hover:bg-white/10"
            >
              Contact Us
            </Button>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default SpecialTours;  