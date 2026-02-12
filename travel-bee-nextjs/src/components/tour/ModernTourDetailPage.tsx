'use client';
import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { TourService } from '@/lib/tour';
import Breadcrumb from '@/components/common/Breadcrumb';
import ModernTourHero from './ModernTourHero';
import ModernTourContent from './ModernTourContent';
import TourTrustSignals from './TourTrustSignals';
import InteractiveMap from './InteractiveMap';
import MobileOptimizedCTA from './MobileOptimizedCTA';
import { getImageUrl, generateTourSchema, generateFaqSchema } from '@/utils/tourHelpers';
import { trackTourInteraction } from '@/utils/gtm';

interface FAQ {
  question: string;
  answer: string;
}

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
  itinerary?: string;
  inclusions?: string;
  exclusions?: string;
  additional_info?: string;
  days?: string[];
  slug?: string;
}

const ModernTourDetailPage = () => {
  const { slug } = useParams();
  const [tour, setTour] = useState<Tour | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [relatedTours, setRelatedTours] = useState<Tour[]>([]);
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [tourImages, setTourImages] = useState<string[]>([]);

  useEffect(() => {
    const fetchTourData = async () => {
      try {
        setLoading(true);
        console.log(`Fetching tour data for slug: ${slug}`);
        const data = await TourService.getTourBySlug(slug);
        console.log('Tour data received:', data);
        setTour(data);

        // Mock multiple images for gallery
        if (data.image) {
          setTourImages([
            data.image,
            '/images/blog-inner.avif',
            '/images/car-inner.webp',
            '/images/sasha-set-GURzQwO8Li0-unsplash.jpg',
            '/images/Srilankan-elephants.avif'
          ]);
        }
        
        // Fetch related tours if available
        if (data.id) {
          try {
            const relatedData = await TourService.getFeaturedTours(3);
            setRelatedTours(relatedData || []);
          } catch (err) {
            console.error('Error fetching related tours:', err);
          }
          
          // Set default FAQs for SEO
          setFaqs([
            { 
              question: "What is included in this Sri Lanka tour package?", 
              answer: `This tour package typically includes accommodation, transportation with a professional driver, entrance fees to attractions mentioned in the itinerary, and the services mentioned in the inclusions section.` 
            },
            { 
              question: "How can I book this Sri Lanka tour?", 
              answer: "You can request a free quote through our website by clicking the 'Request a Free Quote' button. Our team will get back to you within 24 hours with availability and pricing details." 
            },
            {
              question: "Is this tour customizable?",
              answer: "Yes, we can customize this tour to match your preferences, budget, and schedule. Just let us know your requirements when requesting a free quote."
            }
          ]);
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
    
    // Scroll to top when component mounts or slug changes
    window.scrollTo(0, 0);
  }, [slug]);
  
  // Track tour view in a separate effect that runs after tour is loaded
  useEffect(() => {
    if (tour && !loading) {
      trackTourInteraction(tour.id, tour.title, 'view');
    }
  }, [tour, loading]);

  const handleQuoteRequest = () => {
    if (tour) {
      trackTourInteraction(tour.id, tour.title, 'quote_request');
    }
    // Navigate to quote page or open modal
    window.location.href = '/request-quote';
  };

  const handleSaveTour = () => {
    if (tour) {
      trackTourInteraction(tour.id, tour.title, 'save');
    }
    // Implement save functionality
    console.log('Tour saved');
  };

  const handleShareTour = () => {
    if (tour) {
      trackTourInteraction(tour.id, tour.title, 'share');
    }
    // Implement share functionality
    console.log('Tour shared');
  };
  
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Loading Hero */}
        <div className="h-[70vh] bg-gradient-to-br from-gray-300 to-gray-400 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/40" />
          <div className="absolute inset-0 flex items-end">
            <div className="container mx-auto px-4 pb-12">
              <div className="animate-pulse">
                <div className="h-4 bg-white/30 rounded w-48 mb-4"></div>
                <div className="h-12 bg-white/30 rounded w-96 mb-4"></div>
                <div className="h-6 bg-white/30 rounded w-64 mb-8"></div>
                <div className="h-12 bg-white/30 rounded w-48"></div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Loading Content */}
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-300 rounded w-64"></div>
            <div className="space-y-3">
              <div className="h-4 bg-gray-300 rounded"></div>
              <div className="h-4 bg-gray-300 rounded w-5/6"></div>
              <div className="h-4 bg-gray-300 rounded w-4/6"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !tour) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Tour Not Found</h2>
          <p className="text-gray-600 mb-6">
            {error || "We couldn't find the tour you're looking for."}
          </p>
          <button
            onClick={() => window.location.href = '/tour-packages'}
            className="btn-primary"
          >
            Browse All Tours
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            ...generateTourSchema(tour),
            ...generateFaqSchema(faqs)
          })
        }}
      />

      <div className="min-h-screen bg-gray-50">
        {/* Breadcrumb */}
        <div className="bg-white shadow-sm border-b border-gray-200">
          <div className="container mx-auto px-4 py-4">
            <Breadcrumb 
              title={tour.title}
              items={[
                { name: "Home", path: "/" },
                { name: "Tour Packages", path: "/tour-packages" },
                { name: tour.title, path: "#" }
              ]}
            />
          </div>
        </div>

        {/* Modern Hero Section */}
        <ModernTourHero
          tour={tour}
          images={tourImages}
          onQuoteRequest={handleQuoteRequest}
          onSave={handleSaveTour}
          onShare={handleShareTour}
        />

        {/* Main Content */}
        <div className="relative z-10 -mt-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Tour Content */}
              <div className="lg:col-span-2 space-y-8">
                <ModernTourContent tour={tour} />
                <InteractiveMap 
                  locations={[]} 
                  tourTitle={tour.title} 
                />
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1 space-y-6">
                <TourTrustSignals 
                  tourId={tour.id}
                  tourTitle={tour.title}
                />

                {/* Related Tours */}
                {relatedTours.length > 0 && (
                  <div className="card-modern p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Similar Tours</h3>
                    <div className="space-y-4">
                      {relatedTours.slice(0, 3).map((relatedTour) => (
                        <div key={relatedTour.id} className="group">
                          <a 
                            href={`/tour/${relatedTour.slug || relatedTour.id}`}
                            className="block hover:bg-gray-50 rounded-lg p-3 transition-colors"
                          >
                            <div className="flex gap-3">
                              <img 
                                src={getImageUrl(relatedTour.image)} 
                                alt={relatedTour.title}
                                className="w-16 h-16 object-cover rounded-lg"
                              />
                              <div className="flex-1">
                                <h4 className="font-medium text-gray-900 text-sm group-hover:text-primary line-clamp-2">
                                  {relatedTour.title}
                                </h4>
                                {relatedTour.duration && (
                                  <p className="text-xs text-gray-600 mt-1">
                                    {relatedTour.duration}
                                  </p>
                                )}
                                {relatedTour.price && (
                                  <p className="text-sm font-semibold text-primary mt-1">
                                    From ${relatedTour.price}
                                  </p>
                                )}
                              </div>
                            </div>
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile CTA */}
        <MobileOptimizedCTA
          tourTitle={tour.title}
          price={tour.price}
          onQuoteRequest={handleQuoteRequest}
        />
      </div>
    </>
  );
};

export default ModernTourDetailPage;