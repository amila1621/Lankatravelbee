import React from 'react';
import Breadcrumb from '@/components/common/Breadcrumb';

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Using the automatic breadcrumb generation from URL */}
      <Breadcrumb />
      
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8 text-center">Contact Us</h1>
        
        {/* Contact page content would go here */}
      </div>
    </div>
  );
};

export default ContactPage;