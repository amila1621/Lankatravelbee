import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Breadcrumb from '@/components/common/Breadcrumb';

const FoodTourPage = () => {
  return (
    <>
      <Helmet>
        <title>Authentic Food Tour - Lanka Travel Bee</title>
        <meta name="description" content="Experience the taste of Sri Lanka through a guided culinary adventure. Sample authentic Sri Lankan cuisine from local markets, street food stalls, and family-run eateries." />
        <meta name="keywords" content="Sri Lanka food tour, authentic Sri Lankan cuisine, culinary adventure, street food, Sri Lanka spices, cooking techniques" />
      </Helmet>
      
      {/* Hero Section with Breadcrumb */}
      <div className="bg-gradient-to-r from-lime-600 to-lime-500 text-white">
        <div className="container mx-auto rounded-lg px-4 py-8 md:py-12">
          <Breadcrumb 
            title="Authentic Food Tour"
            items={[
              { name: 'Home', path: '/' },
              { name: 'Special Tours', path: '/special-tours' },
              { name: 'Food Tour', path: '/special-tours/food-tour' }
            ]}
            lightMode
          />
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Back button */}
        {/* <Link to="/" className="flex items-center text-lime-600 mb-6 hover:text-lime-700 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          Back to Home
        </Link> */}
        
        {/* Hero section */}
        <div className="bg-lime-500 rounded-2xl p-8 text-white mb-12">
          <span className="text-xs uppercase tracking-wider font-medium bg-white/20 px-2 py-1 rounded-full inline-block mb-3">
            SPECIAL PROGRAM
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Authentic Food Tour</h1>
          <p className="text-xl opacity-90 max-w-2xl mb-6">Experience the taste of Sri Lanka through a guided culinary adventure</p>
          <button className="bg-white text-lime-600 px-6 py-3 rounded-full font-medium hover:bg-lime-50 transition-colors">
            Book This Experience
          </button>
        </div>
        
        {/* Content */}
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">About this Experience</h2>
            <p className="text-gray-600 mb-4">
              Immerse yourself in the rich flavors and culinary traditions of Sri Lanka. Our authentic food tour takes you through local markets, street food stalls, and family-run eateries to sample the best Sri Lankan cuisine.
            </p>
            <p className="text-gray-600 mb-4">
              Led by experienced local guides, you'll learn about the history and cultural significance behind each dish while enjoying the vibrant atmosphere of Sri Lankan food scenes.
            </p>
            
            <h3 className="text-xl font-bold text-gray-800 mt-6 mb-3">Highlights</h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start">
                <svg className="h-5 w-5 text-lime-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Visit 5-7 different food spots in one tour
              </li>
              <li className="flex items-start">
                <svg className="h-5 w-5 text-lime-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Taste authentic Sri Lankan curries, hoppers, and street food
              </li>
              <li className="flex items-start">
                <svg className="h-5 w-5 text-lime-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Learn about local spices and cooking techniques
              </li>
              <li className="flex items-start">
                <svg className="h-5 w-5 text-lime-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Receive a small recipe book of Sri Lankan classics
              </li>
            </ul>
          </div>
          
          <div>
            <div className="bg-gray-100 p-6 rounded-xl mb-6">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Tour Details</h3>
              <div className="space-y-3">
                <div className="flex border-b border-gray-200 pb-2">
                  <span className="text-gray-600 w-32">Duration</span>
                  <span className="text-gray-800 font-medium">4 hours</span>
                </div>
                <div className="flex border-b border-gray-200 pb-2">
                  <span className="text-gray-600 w-32">Group Size</span>
                  <span className="text-gray-800 font-medium">Max 8 people</span>
                </div>
                <div className="flex border-b border-gray-200 pb-2">
                  <span className="text-gray-600 w-32">Includes</span>
                  <span className="text-gray-800 font-medium">All food & drinks</span>
                </div>
                <div className="flex border-b border-gray-200 pb-2">
                  <span className="text-gray-600 w-32">Price</span>
                  <span className="text-gray-800 font-medium">$45 per person</span>
                </div>
                <div className="flex">
                  <span className="text-gray-600 w-32">Schedule</span>
                  <span className="text-gray-800 font-medium">Daily at 10am & 4pm</span>
                </div>
              </div>
            </div>
            
            <button className="w-full bg-lime-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-lime-600 transition-colors">
              Reserve Your Spot
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default FoodTourPage;
