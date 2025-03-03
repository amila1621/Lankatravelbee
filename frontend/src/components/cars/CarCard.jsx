// src/components/cars/CarCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const CarCard = ({ car }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105">
      <div className="relative h-48">
        <img 
          src={car.image ? `/static/uploads/${car.image}` : '/static/images/car-img_copy.webp'} 
          alt={car.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">{car.name}</h3>
        <div className="flex flex-wrap gap-2 mt-2">
          <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
            {car.category}
          </span>
          <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
            {car.capacity} seats
          </span>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {car.has_ac && <span className="text-xs text-gray-600">A/C</span>}
            {car.has_bluetooth && <span className="text-xs text-gray-600">Bluetooth</span>}
            {car.has_usb && <span className="text-xs text-gray-600">USB</span>}
          </div>
          <span className="text-indigo-600 font-medium">${car.price_per_day}/day</span>
        </div>
        <div className="mt-4">
          <Link
            to={`/request-quote?car_id=${car.id}`}
            className="block text-center w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition"
          >
            Request Quote
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CarCard;