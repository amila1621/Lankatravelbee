import React from 'react';
import { Helmet } from 'react-helmet';
import Breadcrumb from '@/components/common/Breadcrumb';

const ContactUsPage = () => {
  return (
    <>
      <Helmet>
        <title>Contact Us - Lanka Travel Bee</title>
        <meta name="description" content="Get in touch with our team to plan your Sri Lankan adventure or ask any questions." />
        <meta name="keywords" content="contact Lanka Travel Bee, Sri Lanka travel inquiry, travel planning help" />
      </Helmet>
      
      {/* Hero Section with Breadcrumb */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-500 text-white">
        <div className="container mx-auto rounded-lg px-4 py-8 md:py-12">
          <Breadcrumb 
            title="Contact Us"
            items={[
              { name: 'Home', path: '/' },
              { name: 'Contact Us', path: '/contact' }
            ]}
            lightMode
          />
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Hero section */}
        <div className="bg-purple-500 rounded-2xl p-8 text-white mb-12">
          <span className="text-xs uppercase tracking-wider font-medium bg-white/20 px-2 py-1 rounded-full inline-block mb-3">
            GET IN TOUCH
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl opacity-90 max-w-2xl mb-6">Have questions or ready to plan your adventure? We're here to help!</p>
          <button className="bg-white text-purple-600 px-6 py-3 rounded-full font-medium hover:bg-purple-50 transition-colors">
            Send Message
          </button>
        </div>
        
        {/* Contact form and information */}
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Send Us a Message</h2>
            <form className="space-y-4">
              {/* Contact form fields would go here */}
            </form>
          </div>
          
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Information</h2>
            <div className="space-y-4">
              {/* Contact information would go here */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactUsPage;
