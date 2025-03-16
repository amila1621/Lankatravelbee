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
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto py-12 text-center">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded" role="alert">
          {error}
        </div>
      </div>
    );
  }

  if (!tour) {
    return (
      <div className="container mx-auto py-12 text-center">
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded" role="alert">
          Tour not found.
        </div>
        <Link to="/tour-packages" className="mt-4 inline-flex items-center justify-center px-5 py-2 bg-primary text-white rounded-md hover:bg-primary-color-hover transition-colors">
          Back to Tours
        </Link>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{tour.title} - Tour Package | Lanka Travel Bee</title>
        <meta name="description" content={tour.subtitle || `Experience ${tour.title}, a ${tour.duration} tour in Sri Lanka with Lanka Travel Bee. View itinerary, inclusions and book now.`} />
        <meta name="keywords" content={`${tour.category} tour, ${tour.title}, Sri Lanka tour package, ${tour.subcategory}, ${tour.duration} Sri Lanka`} />
        {tour.image && <meta property="og:image" content={`/static/uploads/${tour.image}`} />}
      </Helmet>
      
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section with Breadcrumb */}
        <div className="bg-gradient-to-r from-primary to-primary/80 text-white">
          <div className="container mx-auto rounded-lg px-4 py-8 md:py-12">
            <Breadcrumb 
              title={tour.title}
              items={[
                { name: 'Home', path: '/' },
                { name: 'Tour Packages', path: '/tour-packages' },
                { name: tour.title, path: `/tour/${tour.slug}` }
              ]}
              lightMode
            />
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="relative h-64 md:h-96">
              <img 
                src={tour.image} 
                alt={tour.title}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="p-6">
              <h1 className="text-3xl font-bold text-gray-800">{tour.title}</h1>
              <p className="text-lg text-gray-600 mt-2">{tour.subtitle}</p>
              
              <div className="flex flex-wrap gap-4 mt-4">
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                  {tour.category}
                </span>
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                  {tour.subcategory}
                </span>
                <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">
                  {tour.duration}
                </span>
              </div>
              
              <div className="mt-8">
                <h2 className="text-2xl font-semibold text-gray-800">Description</h2>
                <div className="mt-4 prose max-w-none" dangerouslySetInnerHTML={{ __html: tour.description }} />
              </div>
              
              <div className="mt-8">
                <h2 className="text-2xl font-semibold text-gray-800">Itinerary</h2>
                {tour.days && tour.days.length > 0 ? (
                  <div className="mt-4 space-y-6">
                    {tour.days.map((day) => (
                      <div key={day.day_number} className="border-l-4 border-indigo-500 pl-4">
                        <h3 className="text-xl font-medium text-gray-800">
                          Day {day.day_number}: {day.title}
                        </h3>
                        <div className="mt-2 prose" dangerouslySetInnerHTML={{ __html: day.description }} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="mt-4 prose max-w-none">
                    {/* Use itinerary field directly if there are no days */}
                    <div dangerouslySetInnerHTML={{ __html: tour.itinerary }} />
                  </div>
                )}
              </div>
              
              {tour.inclusions && (
                <div className="mt-8">
                  <h2 className="text-2xl font-semibold text-gray-800">Inclusions</h2>
                  <div className="mt-4 prose max-w-none" dangerouslySetInnerHTML={{ __html: tour.inclusions }} />
                </div>
              )}
              
              {tour.exclusions && (
                <div className="mt-8">
                  <h2 className="text-2xl font-semibold text-gray-800">Exclusions</h2>
                  <div className="mt-4 prose max-w-none" dangerouslySetInnerHTML={{ __html: tour.exclusions }} />
                </div>
              )}
              
              {tour.additional_info && (
                <div className="mt-8">
                  <h2 className="text-2xl font-semibold text-gray-800">Additional Information</h2>
                  <div className="mt-4 prose max-w-none" dangerouslySetInnerHTML={{ __html: tour.additional_info }} />
                </div>
              )}
              
              <div className="mt-12 bg-gray-50 p-6 rounded-lg">
                <h2 className="text-2xl font-semibold text-gray-800">Request a Quote</h2>
                <Link to={`/request-quote?tourId=${tour.id}&tourName=${encodeURIComponent(tour.title)}`} 
                  className="mt-4 inline-flex items-center justify-center px-5 py-2 bg-primary text-white rounded-md hover:bg-primary-color-hover transition-colors">
                  Get a Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TourDetail;