import React from 'react';
import { FaTools, FaHome } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const MaintenancePage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        <div className="flex justify-center mb-6">
          <FaTools className="text-primary text-6xl" />
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Site Under Maintenance
        </h1>
        <p className="text-gray-600 mb-8">
          We're currently performing scheduled maintenance on our website to serve you better.
          Please check back soon. We apologize for any inconvenience.
        </p>
        <p className="text-gray-500 mb-8">
          Our team is working hard to bring the site back as soon as possible.
        </p>
        <div className="flex justify-center">
          <Link to="/" className="bg-primary text-white py-2 px-6 rounded-full flex items-center hover:bg-primary-color-hover transition-colors">
            <FaHome className="mr-2" /> Try Homepage
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MaintenancePage;
