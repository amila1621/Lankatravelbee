import React from 'react';
import Breadcrumb from '@/components/common/Breadcrumb';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Automatically generates breadcrumb based on URL */}
      <Breadcrumb />
      
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8 text-center">About Lanka Travel Bee</h1>
        
        {/* About page content would go here */}
      </div>
    </div>
  );
};

export default AboutPage;