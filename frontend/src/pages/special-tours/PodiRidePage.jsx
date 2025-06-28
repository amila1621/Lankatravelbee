import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Breadcrumb from '@/components/common/Breadcrumb';
import Button from '@/components/common/Button';
import { MapPin, Clock, Calendar, Coffee, Info, MessageSquare, Droplet, Navigation, Wifi } from 'lucide-react';

const PodiRidePage = () => {
  const [activeTab, setActiveTab] = useState('about');

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 24
      }
    }
  };

  return (
    <>
      <Helmet>
        <title>Podi Ride - Lanka Travel Bee</title>
        <meta name="description" content="Lanka Getaways One Way - Podi Rides offers backpacker-friendly bus transport service with refreshments, destination insights, and planned stops to explore Sri Lanka comfortably." />
        <meta name="keywords" content="Lanka Getaways, Podi Rides, Sri Lanka transport, backpacker travel, budget travel, Sigiriya transport, BIA airport transport" />
      </Helmet>
      
      {/* Hero Section with Breadcrumb */}
      <div className="bg-gradient-to-r from-amber-600 to-amber-500 text-white">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <Breadcrumb />
        </div>
      </div>
      
      {/* Main Hero Banner */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/cars/bus.avif" 
            alt="Podi Ride" 
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = '/images/default_tour_image.jpg';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-amber-900/80 to-amber-700/50"></div>
        </div>
        
        <div className="container mx-auto px-6 py-16 md:py-24 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl text-white"
          >
            <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-4">
              SPECIAL PROGRAM
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Lanka Getaways <br/>One Way - Podi Rides
            </h1>
            <p className="text-xl opacity-90 mb-8 leading-relaxed">
              Point-to-point bus service designed with your comfort, convenience, and curiosity in mind.
              Perfect for backpackers and budget-conscious explorers.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button 
                to="/request-quote?service=podi-ride"
                variant="primary"
                className="bg-amber-500 hover:bg-amber-600 px-8 py-3"
              >
                Book Your Ride
              </Button>
              <Button 
                onClick={() => {
                  const scheduleSection = document.getElementById('schedule');
                  if (scheduleSection) {
                    scheduleSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                variant="outline"
                className="border-white/70 hover:bg-white/10"
              >
                View Schedule
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Next Departures */}
      <div id="schedule" className="bg-gradient-to-b from-amber-50 to-white">
        <div className="container mx-auto px-6 py-12">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="text-center mb-10"
            >
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Upcoming Departures</h2>
              <p className="text-gray-600">Book your next adventure with our convenient schedule</p>
            </motion.div>
            
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100"
            >
              <div className="bg-amber-500 text-white py-4 px-6">
                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <Calendar className="mr-2 h-5 w-5" />
                    <h3 className="font-semibold">Today's Schedule</h3>
                  </div>
                  <span className="text-sm bg-white/20 px-3 py-1 rounded-full">
                    Available Seats: 12
                  </span>
                </div>
              </div>
              
              <div className="md:grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100">
                <div className="p-6">
                  <h4 className="text-gray-500 font-medium text-sm mb-3 flex items-center">
                    <MapPin className="h-4 w-4 mr-2" /> PICKUP LOCATIONS
                  </h4>
                  <div className="space-y-4">
                    <div>
                      <p className="font-semibold text-gray-800">Bandaranaike International Airport (BIA)</p>
                      <div className="flex items-center text-gray-600 mt-1">
                        <Clock className="h-4 w-4 mr-2 text-amber-500" />
                        <span>8:30 AM</span>
                      </div>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">Spa Ceylon Negombo</p>
                      <div className="flex items-center text-gray-600 mt-1">
                        <Clock className="h-4 w-4 mr-2 text-amber-500" />
                        <span>9:30 AM</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h4 className="text-gray-500 font-medium text-sm mb-3 flex items-center">
                    <MapPin className="h-4 w-4 mr-2" /> DROP OFF LOCATION
                  </h4>
                  <p className="font-semibold text-gray-800">Sigiriya Lion Rock</p>
                  <div className="flex items-center text-gray-600 mt-1">
                    <Clock className="h-4 w-4 mr-2 text-amber-500" />
                    <span>12:30 PM</span>
                  </div>
                  <div className="mt-3 text-sm text-gray-500">
                    Estimated travel time: 3 hours
                  </div>
                </div>
                
                <div className="p-6">
                  <h4 className="text-gray-500 font-medium text-sm mb-3 flex items-center">
                    <Info className="h-4 w-4 mr-2" /> PRICE DETAILS
                  </h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Adult</span>
                      <span className="font-semibold text-gray-800">$15 USD</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Child (5-12 years)</span>
                      <span className="font-semibold text-gray-800">$10 USD</span>
                    </div>
                    <div className="pt-2 mt-2 border-t border-gray-100">
                      <button className="w-full bg-amber-500 hover:bg-amber-600 text-white py-2 rounded-md transition-colors">
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      
      {/* About & Features Section */}
      <div className="container mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          {/* Tabs */}
          <div className="flex border-b border-gray-200 mb-8">
            <button
              onClick={() => setActiveTab('about')}
              className={`py-2 px-4 font-medium transition-colors border-b-2 mr-4 ${
                activeTab === 'about' ? 'border-amber-500 text-amber-600' : 'border-transparent text-gray-600 hover:text-gray-800'
              }`}
            >
              About
            </button>
            <button
              onClick={() => setActiveTab('features')}
              className={`py-2 px-4 font-medium transition-colors border-b-2 mr-4 ${
                activeTab === 'features' ? 'border-amber-500 text-amber-600' : 'border-transparent text-gray-600 hover:text-gray-800'
              }`}
            >
              Features
            </button>
            <button
              onClick={() => setActiveTab('faq')}
              className={`py-2 px-4 font-medium transition-colors border-b-2 ${
                activeTab === 'faq' ? 'border-amber-500 text-amber-600' : 'border-transparent text-gray-600 hover:text-gray-800'
              }`}
            >
              FAQ
            </button>
          </div>
          
          {/* Tab Content */}
          <div className="mb-12">
            {/* About Tab */}
            {activeTab === 'about' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="prose prose-lg max-w-none">
                  <p className="text-xl font-light text-gray-600 mb-6 leading-relaxed">
                    Discover travel reimagined with Lanka Getaways One Way - Podi Rides, a point-to-point bus 
                    service designed with your comfort, convenience, and curiosity in mind.
                  </p>
                  
                  <h3 className="text-2xl font-semibold text-gray-800 mb-4">What makes us different?</h3>
                  <p className="text-gray-700 mb-6">
                    This isn't just a ride – it's an experience! From the moment you step aboard, we go 
                    beyond transportation to ensure your journey is as enjoyable as your destination.
                  </p>
                  
                  <p className="text-gray-700">
                    Perfect for backpackers and budget-conscious explorers, Podi Rides offers an affordable 
                    yet enriching way to explore Sri Lanka's most iconic destinations.
                  </p>
                  
                  <div className="my-8">
                    <h4 className="text-xl font-semibold text-amber-600 mb-2">Let us take you there—comfortably, conveniently, and with care.</h4>
                    <p className="italic text-gray-600">Lanka Getaways One Way - Podi Rides: More than just a journey.</p>
                  </div>
                </div>
                
                <div className="mt-8">
                  <h3 className="text-2xl font-semibold text-gray-800 mb-6">Popular Routes</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[
                      'BIA → Sigiriya', 
                      'Colombo → Ella', 
                      'Kandy → Sigiriya', 
                      'Galle → Mirissa', 
                      'Negombo → Anuradhapura', 
                      'Ella → Arugam Bay'
                    ].map((route, index) => (
                      <div 
                        key={index} 
                        className="border border-gray-200 rounded-lg p-4 hover:border-amber-300 hover:shadow-md transition-all"
                      >
                        <div className="flex justify-between items-center">
                          <span className="font-medium text-gray-800">{route}</span>
                          <span className="text-amber-600 text-sm bg-amber-50 px-2 py-1 rounded-full">From $10</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
            
            {/* Features Tab */}
            {activeTab === 'features' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <h3 className="text-2xl font-semibold text-gray-800 mb-6">Here's what you'll enjoy:</h3>
                
                <div className="grid md:grid-cols-2 gap-8">
                  {[
                    {
                      icon: <Droplet className="h-6 w-6 text-amber-500" />,
                      title: "Complimentary Refreshments",
                      description: "Stay hydrated on the go with free bottled water for every passenger."
                    },
                    {
                      icon: <Info className="h-6 w-6 text-amber-500" />,
                      title: "Destination Insights",
                      description: "Get excited with a brief introduction to the highlights of your destination, helping you make the most of your visit."
                    },
                    {
                      icon: <MessageSquare className="h-6 w-6 text-amber-500" />,
                      title: "Convenient Washroom Breaks",
                      description: "Travel with ease knowing there are planned stops for your comfort."
                    },
                    {
                      icon: <Coffee className="h-6 w-6 text-amber-500" />,
                      title: "Extra Touches",
                      description: "Enjoy a range of thoughtful services designed to elevate your travel experience."
                    },
                    {
                      icon: <Navigation className="h-6 w-6 text-amber-500" />,
                      title: "Scenic Routes",
                      description: "Experience the beauty of Sri Lanka with carefully selected scenic journeys between destinations."
                    },
                    {
                      icon: <Wifi className="h-6 w-6 text-amber-500" />,
                      title: "Free Wi-Fi",
                      description: "Stay connected during your journey with complimentary Wi-Fi access."
                    }
                  ].map((feature, index) => (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start">
                        <div className="bg-amber-50 rounded-full p-3 mr-4">
                          {feature.icon}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-800 mb-1">
                            {feature.title}
                          </h3>
                          <p className="text-gray-600">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
            
            {/* FAQ Tab */}
            {activeTab === 'faq' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                {[
                  {
                    question: "How do I book a Podi Ride?",
                    answer: "You can book your Podi Ride online through our website, by calling our customer service, or visiting our office in Negombo. We recommend booking at least 24 hours in advance to secure your seat."
                  },
                  {
                    question: "What if I need to cancel my booking?",
                    answer: "We offer full refunds for cancellations made at least 24 hours before departure. Cancellations within 24 hours of departure may be eligible for a partial refund or credit for future travel."
                  },
                  {
                    question: "How much luggage can I bring?",
                    answer: "Each passenger can bring one backpack or medium-sized suitcase plus one small personal item. Additional luggage may incur extra fees and is subject to available space."
                  },
                  {
                    question: "Are there bathrooms on the bus?",
                    answer: "Our buses don't have onboard bathrooms, but we make scheduled comfort stops during longer journeys. The locations and frequency of stops depend on the route."
                  },
                  {
                    question: "Do you offer private charters?",
                    answer: "Yes, we offer private charters for groups who want to customize their journey. Please contact us directly for pricing and availability."
                  }
                ].map((faq, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="bg-white rounded-lg shadow-sm p-6 border border-gray-100"
                  >
                    <h3 className="font-semibold text-gray-800 mb-2">{faq.question}</h3>
                    <p className="text-gray-600">{faq.answer}</p>
                  </motion.div>
                ))}
                
                <div className="bg-amber-50 rounded-lg p-6 border border-amber-100">
                  <h3 className="font-semibold text-gray-800 mb-2">Still have questions?</h3>
                  <p className="text-gray-600 mb-4">
                    Contact our customer service team for more information about our Podi Ride service.
                  </p>
                  <div className="flex space-x-4">
                    <button className="bg-amber-500 text-white hover:bg-amber-600 py-2 px-4 rounded-md transition-colors">
                      Contact Us
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
      
      {/* CTA Section */}
      <div className="bg-amber-600 text-white">
        <div className="container mx-auto px-6 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Experience Podi Ride?</h2>
            <p className="text-xl opacity-90 mb-8">
              Book your journey today and discover why travelers love our unique approach to transportation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                to="/request-quote?service=podi-ride"
                className="bg-white text-amber-600 hover:bg-amber-50"
              >
                Book Now
              </Button>
              <Button 
                to="/contact" 
                variant="outline"
                className="border-white hover:bg-white/10"
              >
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PodiRidePage;
