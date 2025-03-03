// src/components/tours/ToursList.jsx
import React, { useState, useEffect } from 'react';
import { useApi } from '../../hooks/useApi';
import { toursApi } from '../../services/api';
import TourCard from './TourCard';
import LoadingSpinner from '../common/LoadingSpinner';
import ErrorMessage from '../common/ErrorMessage';

const ToursList = ({ category, subcategory }) => {
  const { data: tours, isLoading, error } = useApi(
    () => toursApi.getAll({ category, subcategory }),
    true
  );

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {tours && tours.length > 0 ? (
        tours.map(tour => <TourCard key={tour.id} tour={tour} />)
      ) : (
        <p className="col-span-full text-center text-gray-500">No tours found</p>
      )}
    </div>
  );
};

export default ToursList;