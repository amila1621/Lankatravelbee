import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { TourService } from '@/services/tour';
import Breadcrumb from '@/components/common/Breadcrumb';
import { Helmet } from 'react-helmet';

const TourDetail = () => {
  const { slug } = useParams();
  const [tour, setTour] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTourData = async () => {
      try {
        setLoading(true);
        console.log(`Fetching tour data for slug: ${slug}`);
        const data = await TourService.getTourBySlug(slug);
        console.log('Tour data received:', data);
        setTour(data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching tour:', err);
        // Include more detailed error information
        const errorMessage = err.response?.data?.error || 
                             'Failed to load this tour. Please try again later.';
        setError(errorMessage);
        setLoading(false);
      }
    };
    
    fetchTourData();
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

  return (
    <>
      <Helmet>
        <title>{tour.title || 'Tour Detail'} - Lanka Travel Bee</title>
        <meta 
          name="description" 
          content={tour.meta_description || `Explore ${tour.title} - A unique Sri Lanka travel experience with Lanka Travel Bee.`} 
        />
        <meta 
          name="keywords" 
          content={tour.meta_keywords || `Sri Lanka tour, ${tour.title}, travel Sri Lanka, Lanka Travel Bee`} 
        />
        {tour.featured_image && (
          <meta property="og:image" content={tour.featured_image} />
        )}
      </Helmet>
      
      <div className="bg-gradient-to-r from-primary to-primary/80 text-white">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <Breadcrumb  />
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          {tour.featured_image && (
            <div className="h-64 md:h-96 w-full">
              <img 
                src={tour.featured_image} 
                alt={tour.title} 
                className="w-full h-full object-cover"
              />
            </div>
          )}
          
          <div className="p-6 md:p-8">
            <div className="mb-6">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">{tour.title}</h1>
              {tour.duration && (
                <div className="flex items-center text-gray-600 mb-2">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{tour.duration}</span>
                </div>
              )}
              
              <div className="flex flex-wrap gap-2 mb-4">
                {tour.categories?.map((category, index) => (
                  <span key={index} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                    {category.name}
                  </span>
                ))}
              </div>
              
              {tour.price && (
                <div className="text-2xl font-bold text-primary mb-6">
                  ${tour.price} <span className="text-sm text-gray-500 font-normal">per person</span>
                </div>
              )}
              
              <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: tour.description }} />
            </div>
            
            <div className="mt-8">
              <Link
                to="/request-quote"
                state={{ tourId: tour.id, tourName: tour.title }}
                className="inline-block bg-primary hover:bg-primary-dark text-white font-bold py-3 px-8 rounded-lg transition duration-300"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TourDetail;