import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { TourService } from '@/services/tour';
import Breadcrumb from '@/components/common/Breadcrumb';
import { Helmet } from 'react-helmet';
import { getImageUrl, generateTourSchema, generateFaqSchema } from '@/utils/tourHelpers';
import { trackTourInteraction } from '@/utils/gtm';

const TourDetail = () => {
  const { slug } = useParams();
  const [tour, setTour] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('description');
  const [relatedTours, setRelatedTours] = useState([]);
  const [faqs, setFaqs] = useState([]);

  useEffect(() => {
    const fetchTourData = async () => {
      try {
        setLoading(true);
        console.log(`Fetching tour data for slug: ${slug}`);
        const data = await TourService.getTourBySlug(slug);
        console.log('Tour data received:', data);
        setTour(data);
        
        // Fetch related tours if available
        if (data.id) {
          try {
            // Add a function to TourService to get related tours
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
              answer: "You can request a quote through our website by clicking the 'Request a Quote' button. Our team will get back to you within 24 hours with availability and pricing details." 
            },
            {
              question: "Is this tour customizable?",
              answer: "Yes, we can customize this tour to match your preferences, budget, and schedule. Just let us know your requirements when requesting a quote."
            }
          ]);
          
          // Track tour view
          if (tour) {
            trackTourInteraction(tour.id, tour.title, 'view');
          }
        }
        
        setLoading(false);
      } catch (err) {
        console.error('Error fetching tour:', err);
        const errorMessage = err.response?.data?.error || 
                           'Failed to load this tour. Please try again later.';
        setError(errorMessage);
        setLoading(false);
      }
    };
    
    fetchTourData();
    
    // Scroll to top when component mounts or slug changes
    window.scrollTo(0, 0);
  }, [slug]);
  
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
        <Link to="/tour-packages" className="mt-4 inline-block px-6 py-2 bg-primary text-white rounded hover:bg-primary-dark">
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
        <Link to="/tour-packages" className="mt-4 inline-block px-6 py-2 bg-primary text-white rounded hover:bg-primary-dark">
          Browse Tours
        </Link>
      </div>
    );
  }

  // Format image URL properly using the helper function
  const imageUrl = getImageUrl(tour?.image);

  // Generate schema markup for SEO
  const schemaTour = generateTourSchema(tour);
  const schemaFAQ = generateFaqSchema(faqs);

  // Add tracking to your CTA button clicks
  const handleRequestQuoteClick = () => {
    if (tour) {
      trackTourInteraction(tour.id, tour.title, 'quote_request');
    }
  };

  return (
    <>
      <Helmet>
        <title>{tour.title || 'Tour Detail'} - Sri Lanka Tour Packages | Lanka Travel Bee</title>
        <meta 
          name="description" 
          content={tour.meta_description || tour.subtitle || `Explore ${tour.title} - A unique Sri Lanka travel experience with professional guides and drivers. Book your perfect Sri Lanka adventure today!`} 
        />
        <meta 
          name="keywords" 
          content={tour.meta_keywords || `Sri Lanka tour, ${tour.title}, travel Sri Lanka, Lanka Travel Bee, rent a car with driver in Sri Lanka`} 
        />
        {imageUrl && (
          <meta property="og:image" content={imageUrl} />
        )}
        <meta property="og:title" content={`${tour.title} - Sri Lanka Tour Package | Lanka Travel Bee`} />
        <meta property="og:description" content={tour.subtitle || `Explore ${tour.title} - A unique Sri Lanka travel experience`} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://lankatravelbee.com/tour/${slug}`} />
        
        {/* Twitter Card data */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${tour.title} - Sri Lanka Tour Package`} />
        <meta name="twitter:description" content={tour.subtitle || `Explore ${tour.title} - A unique Sri Lanka travel experience`} />
        {imageUrl && (
          <meta name="twitter:image" content={imageUrl} />
        )}
        
        {/* JSON-LD Schema Markup */}
        <script type="application/ld+json">{schemaTour}</script>
        {schemaFAQ && <script type="application/ld+json">{schemaFAQ}</script>}
      </Helmet>
      
      <div className="bg-gradient-to-r from-primary to-primary/80 text-white">
        <div className="container mx-auto px-4 py-6 md:py-8">
          <Breadcrumb />
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-6 md:py-8">
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          {imageUrl && (
            <div className="h-56 sm:h-64 md:h-96 w-full">
              <img 
                src={imageUrl} 
                alt={tour.title} 
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = '/images/default_tour_image.jpg';
                }}
              />
            </div>
          )}
          
          <div className="p-4 md:p-6 lg:p-8">
            <div className="mb-6">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-2">{tour.title}</h1>
              {tour.subtitle && (
                <p className="text-gray-600 text-base md:text-lg mb-4">{tour.subtitle}</p>
              )}
              
              <div className="flex flex-wrap items-center gap-2 md:gap-4 mb-4">
                {tour.duration && (
                  <div className="flex items-center text-gray-600 text-sm md:text-base">
                    <svg className="w-4 h-4 md:w-5 md:h-5 mr-1 md:mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{tour.duration}</span>
                  </div>
                )}
                
                <div className="flex flex-wrap gap-2 mt-1 sm:mt-0">
                  {tour.category && (
                    <span className="px-2 py-1 text-xs md:text-sm bg-primary/10 text-primary rounded-full">
                      {tour.category}
                    </span>
                  )}
                  
                  {tour.subcategory && (
                    <span className="px-2 py-1 text-xs md:text-sm bg-blue-50 text-blue-600 rounded-full">
                      {tour.subcategory}
                    </span>
                  )}
                </div>
              </div>
              
              {tour.price && (
                <div className="text-xl md:text-2xl font-bold text-primary mb-4 md:mb-6">
                  ${tour.price} <span className="text-xs md:text-sm text-gray-500 font-normal">per person</span>
                </div>
              )}
              
              {/* Mobile Tab Selector */}
              <div className="md:hidden mb-4">
                <select 
                  value={activeTab}
                  onChange={(e) => setActiveTab(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="description">Overview</option>
                  {tour.itinerary && <option value="itinerary">Itinerary</option>}
                  {tour.inclusions && <option value="inclusions">Inclusions</option>}
                  {tour.exclusions && <option value="exclusions">Exclusions</option>}
                  {tour.additional_info && <option value="additional_info">Additional Info</option>}
                </select>
              </div>
              
              {/* Desktop Tab Navigation */}
              <div className="hidden md:block border-b border-gray-200 mb-6">
                <nav className="flex flex-wrap space-x-4">
                  <button 
                    onClick={() => setActiveTab('description')}
                    className={`py-2 px-1 ${activeTab === 'description' ? 'text-primary border-b-2 border-primary font-medium' : 'text-gray-500 hover:text-primary'}`}
                  >
                    Overview
                  </button>
                  
                  {tour.itinerary && (
                    <button 
                      onClick={() => setActiveTab('itinerary')}
                      className={`py-2 px-1 ${activeTab === 'itinerary' ? 'text-primary border-b-2 border-primary font-medium' : 'text-gray-500 hover:text-primary'}`}
                    >
                      Itinerary
                    </button>
                  )}
                  
                  {tour.inclusions && (
                    <button 
                      onClick={() => setActiveTab('inclusions')}
                      className={`py-2 px-1 ${activeTab === 'inclusions' ? 'text-primary border-b-2 border-primary font-medium' : 'text-gray-500 hover:text-primary'}`}
                    >
                      Inclusions
                    </button>
                  )}
                  
                  {tour.exclusions && (
                    <button 
                      onClick={() => setActiveTab('exclusions')}
                      className={`py-2 px-1 ${activeTab === 'exclusions' ? 'text-primary border-b-2 border-primary font-medium' : 'text-gray-500 hover:text-primary'}`}
                    >
                      Exclusions
                    </button>
                  )}
                  
                  {tour.additional_info && (
                    <button 
                      onClick={() => setActiveTab('additional_info')}
                      className={`py-2 px-1 ${activeTab === 'additional_info' ? 'text-primary border-b-2 border-primary font-medium' : 'text-gray-500 hover:text-primary'}`}
                    >
                      Additional Info
                    </button>
                  )}
                </nav>
              </div>
              
              {/* Tab content */}
              <div className="prose prose-sm sm:prose max-w-none">
                {activeTab === 'description' && (
                  <div dangerouslySetInnerHTML={{ __html: tour.description }} />
                )}
                
                {activeTab === 'itinerary' && tour.itinerary && (
                  <div className="space-y-4 md:space-y-6" dangerouslySetInnerHTML={{ __html: tour.itinerary }} />
                )}
                
                {activeTab === 'inclusions' && tour.inclusions && (
                  <div className="bg-green-50 p-3 md:p-4 rounded" dangerouslySetInnerHTML={{ __html: tour.inclusions }} />
                )}
                
                {activeTab === 'exclusions' && tour.exclusions && (
                  <div className="bg-red-50 p-3 md:p-4 rounded" dangerouslySetInnerHTML={{ __html: tour.exclusions }} />
                )}
                
                {activeTab === 'additional_info' && tour.additional_info && (
                  <div className="bg-gray-50 p-3 md:p-4 rounded" dangerouslySetInnerHTML={{ __html: tour.additional_info }} />
                )}
                
                {activeTab === 'faqs' && faqs.length > 0 && (
                  <div className="faq-section">
                    <h3 className="text-xl font-semibold mb-6">Frequently Asked Questions</h3>
                    {faqs.map((faq, index) => (
                      <div key={index} className="faq-item">
                        <h4 className="faq-question">{faq.question}</h4>
                        <div className="faq-answer">{faq.answer}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Days summary (if available) */}
              {tour.days && tour.days.length > 0 && activeTab === 'description' && (
                <div className="mt-6 md:mt-8">
                  <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-3 md:mb-4">Tour Schedule</h3>
                  <div className="space-y-3 md:space-y-4">
                    {tour.days.map((day, index) => (
                      <div key={index} className="border-l-4 border-primary pl-3 md:pl-4 py-2">
                        <h4 className="font-medium text-base md:text-lg">Day {index + 1}</h4>
                        <p className="text-sm md:text-base text-gray-600">{day}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* SEO-friendly internal link to car rental */}
              <p className="text-gray-600 mb-4">
                Explore the beauty of Sri Lanka with our expert guides and dedicated drivers. This tour includes a <Link to="/car-rentals" className="internal-link">professional driver in Sri Lanka</Link> who will ensure a comfortable and safe journey throughout your trip.
              </p>
              
              {/* FAQ section at the bottom for SEO even if not active tab */}
              {faqs.length > 0 && activeTab !== 'faqs' && (
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <h3 className="text-xl font-semibold mb-4">Frequently Asked Questions</h3>
                  <div className="space-y-4">
                    {faqs.slice(0, 3).map((faq, index) => (
                      <div key={index} className="faq-item">
                        <h4 className="faq-question">{faq.question}</h4>
                        <div className="faq-answer">{faq.answer}</div>
                      </div>
                    ))}
                    {faqs.length > 3 && (
                      <button 
                        onClick={() => setActiveTab('faqs')}
                        className="text-primary hover:text-primary-dark font-medium"
                      >
                        View all FAQs
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
            
            {/* Call to action buttons */}
            <div className="mt-6 md:mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                to="/request-quote"
                state={{ tourId: tour.id, tourName: tour.title }}
                className="w-full sm:w-auto text-center inline-block bg-primary hover:bg-primary-dark text-white font-bold py-3 px-6 md:px-8 rounded-lg transition duration-300"
                onClick={handleRequestQuoteClick}
              >
                Request a Quote
              </Link>
              
              <Link
                to="/tour-packages"
                className="w-full sm:w-auto text-center inline-block bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-3 px-6 md:px-8 rounded-lg transition duration-300"
              >
                Browse More Tours
              </Link>
            </div>
            
            {/* Sticky mobile CTA */}
            <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white shadow-lg p-3 border-t border-gray-200 z-10">
              <Link
                to="/request-quote"
                state={{ tourId: tour.id, tourName: tour.title }}
                className="w-full block text-center bg-primary hover:bg-primary-dark text-white font-bold py-3 rounded-lg transition duration-300"
              >
                Request a Quote
              </Link>
            </div>
            
            {/* Related Tours Section - SEO optimized with internal links */}
            {relatedTours.length > 0 && (
              <div className="mt-12 pt-8 border-t border-gray-200">
                <h3 className="text-2xl font-semibold mb-6">You Might Also Like</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {relatedTours.map((relatedTour) => (
                    <Link 
                      key={relatedTour.id} 
                      to={`/tour/${relatedTour.slug || relatedTour.id}`}
                      className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
                    >
                      <div className="h-40 overflow-hidden">
                        <img 
                          src={getImageUrl(relatedTour.image)} 
                          alt={relatedTour.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4">
                        <h4 className="font-medium text-gray-800 mb-1">{relatedTour.title}</h4>
                        {relatedTour.duration && <p className="text-sm text-gray-600">{relatedTour.duration}</p>}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
            
            {/* SEO internal linking section */}
            <div className="mt-12 pt-6 border-t border-gray-200">
              <h3 className="text-lg font-semibold mb-4">Explore More Sri Lanka Options</h3>
              <p className="mb-4 text-gray-600">
                Looking for other experiences in Sri Lanka? Check out our <Link to="/car-rentals" className="internal-link">car and driver hire in Sri Lanka</Link> services for a customized experience, or browse our collection of <Link to="/tour-packages" className="internal-link">Sri Lanka tour packages</Link> for more inspiration. For a unique experience, don't miss our <Link to="/special-tours" className="internal-link">special experience tours</Link> in Sri Lanka.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TourDetail;