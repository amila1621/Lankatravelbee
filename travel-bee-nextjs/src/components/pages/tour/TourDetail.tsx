'use client';
import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { TourService } from '@/lib/tour';
import Breadcrumb from '@/components/common/Breadcrumb';
import { getImageUrl, generateTourSchema, generateFaqSchema } from '@/utils/tourHelpers';
import { trackTourInteraction } from '@/utils/gtm';

export interface TourFAQ {
  question: string;
  answer: string;
}

export interface Tour {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  image?: string;
  images?: string[];
  duration?: string;
  price?: number;
  category?: string;
  subcategory?: string;
  itinerary?: string;
  inclusions?: string;
  exclusions?: string;
  additional_info?: string;
  days?: string[];
  slug?: string;
}

const DEFAULT_FAQS: TourFAQ[] = [
  {
    question: "What is included in this Sri Lanka tour package?",
    answer: "This tour package typically includes accommodation, transportation with a professional driver, entrance fees to attractions mentioned in the itinerary, and the services mentioned in the inclusions section."
  },
  {
    question: "How can I book this Sri Lanka tour?",
    answer: "You can request a free quote through our website by clicking the 'Request a Free Quote' button. Our team will get back to you within 24 hours with availability and pricing details."
  },
  {
    question: "Is this tour customizable?",
    answer: "Yes, we can customize this tour to match your preferences, budget, and schedule. Just let us know your requirements when requesting a free quote."
  }
];

const TourDetail = ({ initialData }: { initialData?: Tour | null } = {}) => {
  const { slug } = useParams();
  const [activeSection, setActiveSection] = useState('overview');
  const [isSticky, setIsSticky] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showGallery, setShowGallery] = useState(false);
  const [isImageFullscreen, setIsImageFullscreen] = useState(false);
  const sectionRefs = useRef<{[key: string]: HTMLElement | null}>({});

  const [tour, setTour] = useState<Tour | null>(initialData ?? null);
  const [loading, setLoading] = useState(initialData == null);
  const [error, setError] = useState<string | null>(null);
  const [relatedTours, setRelatedTours] = useState<Tour[]>([]);
  const [faqs, setFaqs] = useState<TourFAQ[]>(initialData ? DEFAULT_FAQS : []);

  useEffect(() => {
    window.scrollTo(0, 0);

    if (initialData) {
      // Data was pre-fetched server-side — only load secondary data client-side
      TourService.getFeaturedTours(3)
        .then(data => setRelatedTours(data || []))
        .catch(() => {});
      return;
    }

    const fetchTourData = async () => {
      try {
        setLoading(true);
        console.log(`Fetching tour data for slug: ${slug}`);
        const data = await TourService.getTourBySlug(slug);
        console.log('Tour data received:', data);
        setTour(data);

        if (data.id) {
          try {
            const relatedData = await TourService.getFeaturedTours(3);
            setRelatedTours(relatedData || []);
          } catch (err) {
            console.error('Error fetching related tours:', err);
          }
          setFaqs(DEFAULT_FAQS);
        }

        setLoading(false);
      } catch (err: unknown) {
        console.error('Error fetching tour:', err);
        let errorMessage = 'Failed to load this tour. Please try again later.';

        if (err && typeof err === 'object' && 'response' in err &&
            err.response && typeof err.response === 'object' &&
            'data' in err.response && err.response.data &&
            typeof err.response.data === 'object' && 'error' in err.response.data) {
          errorMessage = String(err.response.data.error);
        }

        setError(errorMessage);
        setLoading(false);
      }
    };

    fetchTourData();
  }, [slug]);

  // Track tour view in a separate effect that runs after tour is loaded
  useEffect(() => {
    if (tour && !loading) {
      trackTourInteraction(tour.id, tour.title, 'view');
    }
  }, [tour, loading]);

  // Toggle FAQ expansion
  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  // Navigate to a specific section
  const scrollToSection = (sectionId: string) => {
    const element = sectionRefs.current[sectionId];
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 120, // Account for fixed header
        behavior: 'smooth'
      });
      setActiveSection(sectionId);
    }
  };

  // Handle scroll to detect when sections come into view
  useEffect(() => {
    const handleScroll = () => {
      if (!tour) return; // Don't process if tour isn't loaded
      
      const scrollPosition = window.scrollY + 200;

      // Find the section that'scurrently in view
      Object.entries(sectionRefs.current).forEach(([sectionId, element]) => {
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
            setActiveSection(sectionId);
          }
        }
      });

      // Handle sticky navigation
      setIsSticky(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [tour]);

  // Format image URL properly using the helper function
  const imageUrl = tour ? getImageUrl(tour.image) : null;
  const allImages = tour && tour.images && tour.images.length > 0 
    ? tour.images.map(img => getImageUrl(img)) 
    : imageUrl ? [imageUrl] : [];

  // Handle keyboard navigation for image gallery
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!tour || !isImageFullscreen || allImages.length === 0) return; // Don't process if tour isn't loaded or conditions aren't met
      
      if (e.key === 'Escape') {
        setIsImageFullscreen(false);
      } else if (e.key === 'ArrowLeft') {
        setCurrentImageIndex(prev => prev === 0 ? allImages.length - 1 : prev - 1);
      } else if (e.key === 'ArrowRight') {
        setCurrentImageIndex(prev => prev === allImages.length - 1 ? 0 : prev + 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isImageFullscreen, allImages, tour]);

  if (loading) {
    return (
      <div className="container mx-auto py-12 text-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading tour details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto py-12 text-center">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded" role="alert">
          {error}
        </div>
        <Link href="/tour-packages" className="mt-4 inline-block px-6 py-2 bg-primary text-white rounded hover:bg-primary-dark">
          Back to Tours
        </Link>
      </div>
    );
  }

  if (!tour) {
    return (
      <div className="container mx-auto py-12 text-center">
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded" role="alert">
          Tour not found.
        </div>
        <Link href="/tour-packages" className="mt-4 inline-block px-6 py-2 bg-primary text-white rounded hover:bg-primary-dark">
          Browse Tours
        </Link>
      </div>
    );
  }

  // Add tracking to your CTA button clicks
  const handleRequestQuoteClick = () => {
    if (tour) {
      trackTourInteraction(tour.id, tour.title, 'quote_request');
    }
  };

  // Navigation items for sidebar
  const navItems = [
    { id: 'overview', label: 'Overview' },
    tour.itinerary && { id: 'itinerary', label: 'Itinerary' },
    tour.inclusions && { id: 'inclusions', label: 'Inclusions' },
    tour.exclusions && { id: 'exclusions', label: 'Exclusions' },
    tour.additional_info && { id: 'additional_info', label: 'Additional Info' },
    faqs.length > 0 && { id: 'faqs', label: 'FAQs' },
  ].filter(Boolean) as { id: string; label: string }[];

  // Generate schema markup for SEO
  const schemaTour = generateTourSchema({ ...tour, slug: slug as string });
  const schemaFAQ = generateFaqSchema(faqs);

  return (
    <>
      {schemaTour && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: schemaTour }}
        />
      )}
      {schemaFAQ && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: schemaFAQ }}
        />
      )}
      <div className="bg-gradient-to-r from-primary to-primary/80 text-white">
        <div className="container mx-auto px-4 py-6 md:py-8">
          <Breadcrumb
            title={tour?.title || "Tour Details"}
            items={[
              { name: "Home", path: "/" },
              { name: "Tour Packages", path: "/tour-packages" },
              { name: tour?.title || "Tour Details", path: "#" }
            ]}
          />
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 md:py-8">
        {/* Hero Section */}
        <motion.div 
          className="rounded-2xl shadow-xl overflow-hidden mb-8 bg-gradient-to-br from-gray-50 to-gray-100"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative">
            <div className="h-64 sm:h-80 md:h-96 w-full overflow-hidden rounded-t-2xl">
              <img
                src={allImages[currentImageIndex]}
                alt={tour.title}
                className="w-full h-full object-cover cursor-pointer transition-transform duration-500 hover:scale-105"
                onClick={() => setIsImageFullscreen(true)}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/images/default_tour_image.jpg';
                }}
              />
            </div>
            
            {/* Image counter */}
            {allImages.length > 1 && (
              <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm backdrop-blur-sm">
                {currentImageIndex + 1} / {allImages.length}
              </div>
            )}
            
            {/* Navigation arrows */}
            {allImages.length > 1 && (
              <>
                <button 
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-all duration-300 hover:scale-110"
                  onClick={() => setCurrentImageIndex(prev => prev === 0 ? allImages.length - 1 : prev - 1)}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button 
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-all duration-300 hover:scale-110"
                  onClick={() => setCurrentImageIndex(prev => prev === allImages.length - 1 ? 0 : prev + 1)}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </>
            )}
            
            {/* Thumbnail strip */}
            {allImages.length > 1 && (
              <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-2 flex justify-center gap-2 backdrop-blur-sm">
                {allImages.map((_, idx) => (
                  <button
                    key={idx}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${currentImageIndex === idx ? 'bg-white scale-125' : 'bg-gray-400'}`}
                    onClick={() => setCurrentImageIndex(idx)}
                    aria-label={`View image ${idx + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
          
          <div className="p-6 md:p-8 bg-white">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">
              <div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-2 leading-tight">{tour.title}</h1>
                {tour.subtitle && (
                  <p className="text-gray-600 text-lg md:text-xl mb-4">{tour.subtitle}</p>
                )}
                
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  {tour.duration && (
                    <div className="flex items-center text-gray-700 bg-gray-100 px-3 py-1.5 rounded-full">
                      <svg className="w-5 h-5 mr-2 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="font-medium">{tour.duration}</span>
                    </div>
                  )}
                  
                  {tour.category && (
                    <span className="px-3 py-1.5 text-sm bg-primary/10 text-primary rounded-full font-medium">
                      {tour.category}
                    </span>
                  )}
                  
                  {tour.subcategory && (
                    <span className="px-3 py-1.5 text-sm bg-secondary/20 text-accent rounded-full font-medium">
                      {tour.subcategory}
                    </span>
                  )}
                </div>
              </div>
              
              <div className="flex flex-col items-end">
                {tour.price && (
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-4">
                    ${tour.price} <span className="text-base text-gray-500 font-normal">per person</span>
                  </div>
                )}
                
                <Link
                  href="/request-quote"
                  className="group relative w-full md:w-auto text-center bg-gradient-to-r from-primary to-[#4a7824] text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                  onClick={handleRequestQuoteClick}
                >
                  <span className="relative z-10">Request a Free Quote</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#4a7824] to-primary rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation - Hidden on mobile, shown on desktop */}
          <div className={`lg:w-64 flex-shrink-0 hidden lg:block ${isSticky ? 'sticky top-24' : ''}`}>
            <motion.div 
              className="bg-white rounded-2xl shadow-lg p-5 sticky top-24 border border-gray-100"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <div className="font-bold text-gray-800 mb-4 text-lg">Tour Sections</div>
              <nav>
                <ul className="space-y-1">
                  {navItems.map((item) => (
                    <li key={item.id}>
                      <button
                        onClick={() => scrollToSection(item.id)}
                        className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 flex items-center ${
                          activeSection === item.id
                            ? 'bg-primary/10 text-primary font-semibold shadow-inner'
                            : 'text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        <span>{item.label}</span>
                        {activeSection === item.id && (
                          <svg className="ml-auto w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
              
              <div className="mt-6 pt-5 border-t border-gray-200">
                <Link
                  href="/request-quote"
                  className="w-full block text-center bg-gradient-to-r from-primary to-[#4a7824] text-white font-bold py-3.5 px-4 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg"
                  onClick={handleRequestQuoteClick}
                >
                  Book This Tour
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Main Content */}
          <div className="flex-grow">
            {/* Mobile Navigation */}
            <div className="lg:hidden mb-6">
              <select
                value={activeSection}
                onChange={(e) => scrollToSection(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-xl bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
              >
                {navItems.map((item) => (
                  <option key={item.id} value={item.id}>{item.label}</option>
                ))}
              </select>
            </div>

            {/* Overview Section */}
            <motion.section
              id="overview"
              ref={el => sectionRefs.current.overview = el}
              className="mb-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center mb-5">
                <h2 className="text-2xl font-bold text-gray-800">Overview</h2>
                <div className="ml-3 w-10 h-1 bg-primary rounded-full"></div>
              </div>
              <div 
                className="prose prose-sm sm:prose max-w-none text-gray-600 bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
                dangerouslySetInnerHTML={{ __html: tour.description }} 
              />
              
              {/* Days summary (if available) */}
              {tour.days && tour.days.length > 0 && (
                <div className="mt-8">
                  <div className="flex items-center mb-5">
                    <h3 className="text-xl font-semibold text-gray-800">Tour Schedule</h3>
                    <div className="ml-3 w-8 h-0.5 bg-primary"></div>
                  </div>
                  <div className="space-y-4">
                    {tour.days.map((day, index) => (
                      <motion.div 
                        key={index} 
                        className="flex items-start p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-100 shadow-sm"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                      >
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold mr-4">
                          {index + 1}
                        </div>
                        <div>
                          <h4 className="font-medium text-base md:text-lg text-gray-800">{day.title || `Day ${day.day_number || index + 1}`}</h4>
                          <p className="text-sm md:text-base text-gray-600">{day.description}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </motion.section>

            {/* Itinerary Section */}
            {tour.itinerary && (
              <motion.section
                id="itinerary"
                ref={el => sectionRefs.current.itinerary = el}
                className="mb-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center mb-5">
                  <h2 className="text-2xl font-bold text-gray-800">Itinerary</h2>
                  <div className="ml-3 w-10 h-1 bg-primary rounded-full"></div>
                </div>
                <div 
                  className="prose prose-sm sm:prose max-w-none bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100"
                  dangerouslySetInnerHTML={{ __html: tour.itinerary }} 
                />
              </motion.section>
            )}

            {/* Inclusions Section */}
            {tour.inclusions && (
              <motion.section
                id="inclusions"
                ref={el => sectionRefs.current.inclusions = el}
                className="mb-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center mb-5">
                  <h2 className="text-2xl font-bold text-gray-800">What's Included</h2>
                  <div className="ml-3 w-10 h-1 bg-green-500 rounded-full"></div>
                </div>
                <div 
                  className="prose prose-sm sm:prose max-w-none bg-green-50 p-6 md:p-8 rounded-2xl border border-green-200"
                  dangerouslySetInnerHTML={{ __html: tour.inclusions }} 
                />
              </motion.section>
            )}

            {/* Exclusions Section */}
            {tour.exclusions && (
              <motion.section
                id="exclusions"
                ref={el => sectionRefs.current.exclusions = el}
                className="mb-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center mb-5">
                  <h2 className="text-2xl font-bold text-gray-800">What's Not Included</h2>
                  <div className="ml-3 w-10 h-1 bg-red-500 rounded-full"></div>
                </div>
                <div 
                  className="prose prose-sm sm:prose max-w-none bg-red-50 p-6 md:p-8 rounded-2xl border border-red-200"
                  dangerouslySetInnerHTML={{ __html: tour.exclusions }} 
                />
              </motion.section>
            )}

            {/* Additional Info Section */}
            {tour.additional_info && (
              <motion.section
                id="additional_info"
                ref={el => sectionRefs.current.additional_info = el}
                className="mb-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center mb-5">
                  <h2 className="text-2xl font-bold text-gray-800">Additional Information</h2>
                  <div className="ml-3 w-10 h-1 bg-blue-500 rounded-full"></div>
                </div>
                <div 
                  className="prose prose-sm sm:prose max-w-none bg-blue-50 p-6 md:p-8 rounded-2xl border border-blue-200"
                  dangerouslySetInnerHTML={{ __html: tour.additional_info }} 
                />
              </motion.section>
            )}

            {/* FAQ Section */}
            {faqs.length > 0 && (
              <motion.section
                id="faqs"
                ref={el => sectionRefs.current.faqs = el}
                className="mb-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center mb-5">
                  <h2 className="text-2xl font-bold text-gray-800">Frequently Asked Questions</h2>
                  <div className="ml-3 w-10 h-1 bg-purple-500 rounded-full"></div>
                </div>
                <div className="space-y-4">
                  {faqs.map((faq, index) => (
                    <motion.div 
                      key={index} 
                      className="border border-gray-200 rounded-2xl overflow-hidden shadow-sm"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <button
                        className="w-full flex justify-between items-center p-5 bg-white hover:bg-gray-50 text-left"
                        onClick={() => toggleFaq(index)}
                        aria-expanded={expandedFaq === index}
                      >
                        <span className="font-medium text-gray-800">{faq.question}</span>
                        <svg 
                          className={`w-5 h-5 text-primary transition-transform duration-300 ${expandedFaq === index ? 'rotate-180' : ''}`} 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24" 
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      
                      <AnimatePresence>
                        {expandedFaq === index && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="p-5 bg-gray-50 border-t border-gray-200">
                              <p className="text-gray-600">{faq.answer}</p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            )}

            {/* Call to action buttons */}
            <div className="mt-10 flex flex-col sm:flex-row gap-5">
              <Link
                href="/request-quote"
                className="flex-1 text-center bg-gradient-to-r from-primary to-[#4a7824] text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                onClick={handleRequestQuoteClick}
              >
                Request a Free Quote
              </Link>

              <Link
                href="/tour-packages"
                className="flex-1 text-center bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-4 px-6 rounded-xl transition-all duration-300"
              >
                Browse More Tours
              </Link>
            </div>

            {/* Sticky mobile CTA */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white shadow-lg p-4 border-t border-gray-200 z-10">
              <Link
                href="/request-quote"
                className="w-full block text-center bg-gradient-to-r from-primary to-[#4a7824] text-white font-bold py-4 rounded-xl transition-all duration-300 shadow-lg"
                onClick={handleRequestQuoteClick}
              >
                Book This Tour
              </Link>
            </div>

            {/* Related Tours Section */}
            {relatedTours.length > 0 && (
              <div className="mt-16 pt-8 border-t border-gray-200">
                <div className="flex items-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-800">You Might Also Like</h3>
                  <div className="ml-3 w-10 h-1 bg-primary rounded-full"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {relatedTours.map((relatedTour, index) => (
                    <motion.div
                      key={relatedTour.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow border border-gray-100"
                    >
                      <Link href={`/tour/${relatedTour.slug || relatedTour.id}`}>
                        <div className="h-48 overflow-hidden">
                          <img
                            src={getImageUrl(relatedTour.image)}
                            alt={relatedTour.title}
                            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                          />
                        </div>
                        <div className="p-5">
                          <h4 className="font-bold text-gray-800 mb-2 text-lg">{relatedTour.title}</h4>
                          <div className="flex items-center text-gray-600 text-sm mb-3">
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>{relatedTour.duration}</span>
                          </div>
                          {relatedTour.price && (
                            <div className="text-primary font-bold text-lg">${relatedTour.price} <span className="text-sm text-gray-500">per person</span></div>
                          )}
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* SEO internal linking section */}
            <div className="mt-16 pt-8 border-t border-gray-200">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">Explore More Sri Lanka Options</h3>
              <p className="mb-4 text-gray-600">
                Looking for other experiences in Sri Lanka? Check out our <Link href="/car-rentals" className="text-primary hover:underline font-medium">car and driver hire in Sri Lanka</Link> services for a customized experience, or browse our collection of <Link href="/tour-packages" className="text-primary hover:underline font-medium">Sri Lanka tour packages</Link> for more inspiration. For a unique experience, don't miss our <Link href="/special-tours" className="text-primary hover:underline font-medium">special experience tours</Link> in Sri Lanka.
              </p>
            </div>
          </div>
        </div>

        {/* Fullscreen Image Modal */}
        <AnimatePresence>
          {isImageFullscreen && (
            <motion.div 
              className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsImageFullscreen(false)}
            >
              <button 
                className="absolute top-4 right-4 text-white p-2 rounded-full hover:bg-white/10 transition-colors z-10"
                onClick={() => setIsImageFullscreen(false)}
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              
              <button 
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white p-2 rounded-full hover:bg-white/10 transition-colors z-10"
                onClick={() => setCurrentImageIndex(prev => prev === 0 ? allImages.length - 1 : prev - 1)}
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              <button 
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white p-2 rounded-full hover:bg-white/10 transition-colors z-10"
                onClick={() => setCurrentImageIndex(prev => prev === allImages.length - 1 ? 0 : prev + 1)}
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
              
              <div className="text-white absolute bottom-4 left-1/2 transform -translate-x-1/2">
                {currentImageIndex + 1} / {allImages.length}
              </div>
              
              <motion.img
                src={allImages[currentImageIndex]}
                alt={`${tour.title} - Image ${currentImageIndex + 1}`}
                className="max-h-[90vh] max-w-[90vw] object-contain"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default TourDetail;