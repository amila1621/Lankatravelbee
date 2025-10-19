'use client';// src/components/tours/ToursList.jsx
import React, { useState, useEffect } from 'react';
import TourCard from './TourCard';
import TourService from '@/lib/tour';

const ToursList = ({ category, subcategory, limit = 12 }) => {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const fetchTours = async () => {
      try {
        setLoading(true);
        let toursData;
        
        // If category is provided, fetch tours by category
        if (category) {
          toursData = await TourService.getToursByCategory(category);
        } 
        // Otherwise fetch all tours with optional filtering
        else {
          const params = { limit };
          if (subcategory) params.subcategory = subcategory;
          
          toursData = await TourService.getAllTours(params);
        }
        
        setTours(Array.isArray(toursData) ? toursData : toursData.tours || []);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching tours:", err);
        setError("Failed to load tours. Please try again later.");
        setLoading(false);
      }
    };
    
    fetchTours();
  }, [category, subcategory, limit]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map(i => (
          <div key={i} className="bg-gray-200 animate-pulse rounded-lg h-64"></div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center p-4 bg-red-50 rounded-lg text-red-500">
        {error}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {tours && tours.length > 0 ? (
        tours.map((tour, index) => (
          <TourCard key={tour.id || index} tour={tour} index={index} />
        ))
      ) : (
        <p className="col-span-full text-center text-gray-500">No tours found</p>
      )}
    </div>
  );
};

export default ToursList;