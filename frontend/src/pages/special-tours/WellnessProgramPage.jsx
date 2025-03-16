import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Breadcrumb from '@/components/common/Breadcrumb';

const WellnessProgramPage = () => {
  return (
    <>
      <Helmet>
        <title>Wellness Program - Lanka Travel Bee</title>
        <meta name="description" content="Rejuvenate your mind, body, and soul with our holistic wellness experiences combining traditional Sri Lankan healing practices with modern wellness techniques." />
        <meta name="keywords" content="wellness program Sri Lanka, yoga retreat, Ayurvedic treatments, meditation, mindfulness, holistic wellness, Sri Lanka retreat" />
      </Helmet>
      
      {/* Hero Section with Breadcrumb */}
      <div className="bg-gradient-to-r from-teal-600 to-teal-500 text-white">
        <div className="container mx-auto rounded-lg px-4 py-8 md:py-12">
          <Breadcrumb 
            title="Wellness Program"
            items={[
              { name: 'Home', path: '/' },
              { name: 'Special Tours', path: '/special-tours' },
              { name: 'Wellness Program', path: '/special-tours/wellness-program' }
            ]}
            lightMode
          />
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Back button */}
        {/* <Link to="/" className="flex items-center text-teal-600 mb-6 hover:text-teal-700 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          Back to Home
        </Link> */}
        
        {/* Hero section */}
        <div className="bg-teal-500 rounded-2xl p-8 text-white mb-12">
          <span className="text-xs uppercase tracking-wider font-medium bg-white/20 px-2 py-1 rounded-full inline-block mb-3">
            SPECIAL PROGRAM
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Wellness Program</h1>
          <p className="text-xl opacity-90 max-w-2xl mb-6">Rejuvenate your mind, body, and soul with our holistic wellness experiences</p>
          <button className="bg-white text-teal-600 px-6 py-3 rounded-full font-medium hover:bg-teal-50 transition-colors">
            Book This Experience
          </button>
        </div>
        
        {/* Content */}
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">About this Program</h2>
            <p className="text-gray-600 mb-4">
              Our wellness program combines traditional Sri Lankan healing practices with modern wellness techniques to create a truly restorative experience. Whether you're seeking relaxation, rejuvenation, or a deeper connection to yourself, our program offers various practices to nourish your wellbeing.
            </p>
            <p className="text-gray-600 mb-4">
              Led by experienced practitioners, you'll participate in yoga sessions, meditation, Ayurvedic treatments, and mindfulness practices in serene natural settings.
            </p>
            
            <h3 className="text-xl font-bold text-gray-800 mt-6 mb-3">Highlights</h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start">
                <svg className="h-5 w-5 text-teal-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Daily yoga and meditation sessions
              </li>
              <li className="flex items-start">
                <svg className="h-5 w-5 text-teal-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Traditional Ayurvedic treatments and consultations
              </li>
              <li className="flex items-start">
                <svg className="h-5 w-5 text-teal-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Nutrient-rich, plant-based meals using local ingredients
              </li>
              <li className="flex items-start">
                <svg className="h-5 w-5 text-teal-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Nature walks and mindfulness practices
              </li>
            </ul>
          </div>
          
          <div>
            <div className="bg-gray-100 p-6 rounded-xl mb-6">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Program Details</h3>
              <div className="space-y-3">
                <div className="flex border-b border-gray-200 pb-2">
                  <span className="text-gray-600 w-32">Duration</span>
                  <span className="text-gray-800 font-medium">3, 5, or 7 days</span>
                </div>
                <div className="flex border-b border-gray-200 pb-2">
                  <span className="text-gray-600 w-32">Group Size</span>
                  <span className="text-gray-800 font-medium">Max 12 people</span>
                </div>
                <div className="flex border-b border-gray-200 pb-2">
                  <span className="text-gray-600 w-32">Includes</span>
                  <span className="text-gray-800 font-medium">All sessions, meals & treatments</span>
                </div>
                <div className="flex border-b border-gray-200 pb-2">
                  <span className="text-gray-600 w-32">Price</span>
                  <span className="text-gray-800 font-medium">From $120 per day</span>
                </div>
                <div className="flex">
                  <span className="text-gray-600 w-32">Location</span>
                  <span className="text-gray-800 font-medium">Beachside retreat center</span>
                </div>
              </div>
            </div>
            
            <button className="w-full bg-teal-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-teal-600 transition-colors">
              Check Availability
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default WellnessProgramPage;
