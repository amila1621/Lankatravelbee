// src/components/cars/CarsList.jsx
import React from 'react';
import { useApi } from '../../hooks/useApi';
import { carsApi } from '../../services/api';
import CarCard from './CarCard';
import LoadingSpinner from '../common/LoadingSpinner';
import ErrorMessage from '../common/ErrorMessage';

const CarsList = ({ category }) => {
  const { data: cars, isLoading, error } = useApi(
    () => carsApi.getAll({ category }),
    true
  );

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {cars && cars.length > 0 ? (
        cars.map(car => <CarCard key={car.id} car={car} />)
      ) : (
        <p className="col-span-full text-center text-gray-500">No cars found</p>
      )}
    </div>
  );
};

export default CarsList;