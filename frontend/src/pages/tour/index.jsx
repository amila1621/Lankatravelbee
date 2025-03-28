import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const TourRedirect = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    // Redirect to the tour packages page
    navigate('/tour-packages', { replace: true });
  }, [navigate]);

  // While redirecting, show a loading state
  return (
    <div className="container mx-auto py-12 text-center">
      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
      <p className="mt-4 text-gray-600">Redirecting to tours...</p>
    </div>
  );
};

export default TourRedirect;
