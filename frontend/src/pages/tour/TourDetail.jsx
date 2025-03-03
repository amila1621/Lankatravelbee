import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useApi } from '@/hooks/useApi';
import { TourService } from '@/services/tour';


const TourDetail = () => {
  const { slug } = useParams();
  const { data: tour, isLoading, error } = useApi(() => TourService.getBySlug(slug), true);

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;
  
  if (!tour) return null;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="relative h-64 md:h-96">
          <img 
            src={tour.image ? `/static/uploads/${tour.image}` : '/static/images/default.avif'} 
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
              <div className="mt-4 prose max-w-none" dangerouslySetInnerHTML={{ __html: tour.itinerary }} />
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
            <QuoteRequestForm tourId={tour.id} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourDetail;