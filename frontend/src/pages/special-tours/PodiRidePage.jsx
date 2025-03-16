import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Breadcrumb from '@/components/common/Breadcrumb';

const PodiRidePage = () => {
  return (
    <>
      <Helmet>
        <title>Podi Ride - Lanka Travel Bee</title>
        <meta name="description" content="Backpacker-friendly bus transport service with flexible schedules and convenient routes for exploring Sri Lanka. Comfortable minibuses connecting major destinations across the island." />
        <meta name="keywords" content="Sri Lanka transport, backpacker travel Sri Lanka, Sri Lanka minibus, budget travel, travel between cities, Sri Lanka routes" />
      </Helmet>
      
      {/* Hero Section with Breadcrumb */}
      <div className="bg-gradient-to-r from-amber-600 to-amber-500 text-white">
        <div className="container mx-auto rounded-lg px-4 py-8 md:py-12">
          <Breadcrumb 
            title="Podi Ride"
            items={[
              { name: 'Home', path: '/' },
              { name: 'Special Tours', path: '/special-tours' },
              { name: 'Podi Ride', path: '/special-tours/podi-ride' }
            ]}
            lightMode
          />
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Back button */}
        {/* <Link to="/" className="flex items-center text-amber-600 mb-6 hover:text-amber-700 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          Back to Home
        </Link> */}
        
        {/* Hero section */}
        <div className="bg-amber-500 rounded-2xl p-8 text-white mb-12">
          <span className="text-xs uppercase tracking-wider font-medium bg-white/20 px-2 py-1 rounded-full inline-block mb-3">
            SPECIAL PROGRAM
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Podi Ride</h1>
          <p className="text-xl opacity-90 max-w-2xl mb-6">Backpacker-friendly bus transport for exploring Sri Lanka</p>
          <button className="bg-white text-amber-600 px-6 py-3 rounded-full font-medium hover:bg-amber-50 transition-colors">
            Book Your Ride
          </button>
        </div>
        
        {/* Content */}
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">About Podi Ride</h2>
            <p className="text-gray-600 mb-4">
              Podi Ride is our convenient, budget-friendly transport service designed specifically for backpackers and travelers who want to explore Sri Lanka with ease. Our comfortable minibuses connect major destinations and hidden gems across the island.
            </p>
            <p className="text-gray-600 mb-4">
              With flexible schedules, convenient pickup points, and knowledgeable local drivers, Podi Ride makes traveling between destinations stress-free and enjoyable, letting you focus on the amazing experiences Sri Lanka has to offer.
            </p>
            
            <h3 className="text-xl font-bold text-gray-800 mt-6 mb-3">Why Choose Podi Ride</h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start">
                <svg className="h-5 w-5 text-amber-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Direct routes between popular destinations
              </li>
              <li className="flex items-start">
                <svg className="h-5 w-5 text-amber-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Air-conditioned, comfortable minibuses
              </li>
              <li className="flex items-start">
                <svg className="h-5 w-5 text-amber-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Free WiFi and charging points onboard
              </li>
              <li className="flex items-start">
                <svg className="h-5 w-5 text-amber-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                Flexible booking and last-minute availability
              </li>
            </ul>
          </div>
          
          <div>
            <div className="bg-gray-100 p-6 rounded-xl mb-6">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Service Details</h3>
              <div className="space-y-3">
                <div className="flex border-b border-gray-200 pb-2">
                  <span className="text-gray-600 w-32">Routes</span>
                  <span className="text-gray-800 font-medium">10+ destinations across Sri Lanka</span>
                </div>
                <div className="flex border-b border-gray-200 pb-2">
                  <span className="text-gray-600 w-32">Schedule</span>
                  <span className="text-gray-800 font-medium">Daily departures</span>
                </div>
                <div className="flex border-b border-gray-200 pb-2">
                  <span className="text-gray-600 w-32">Price</span>
                  <span className="text-gray-800 font-medium">From $8 per ride</span>
                </div>
                <div className="flex border-b border-gray-200 pb-2">
                  <span className="text-gray-600 w-32">Luggage</span>
                  <span className="text-gray-800 font-medium">One backpack + one small bag included</span>
                </div>
                <div className="flex">
                  <span className="text-gray-600 w-32">Booking</span>
                  <span className="text-gray-800 font-medium">Online or at our reception</span>
                </div>
              </div>
            </div>
            
            <button className="w-full bg-amber-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-amber-600 transition-colors">
              Check Routes & Availability
            </button>
          </div>
        </div>
        
        {/* Popular routes section */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Popular Routes</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {['Colombo → Ella', 'Kandy → Sigiriya', 'Galle → Mirissa', 'Negombo → Anuradhapura', 'Ella → Arugam Bay', 'Colombo → Kandy'].map((route, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 hover:border-amber-300 transition-colors">
                <div className="flex justify-between items-center">
                  <span className="font-medium">{route}</span>
                  <span className="text-amber-600">From $10</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default PodiRidePage;
