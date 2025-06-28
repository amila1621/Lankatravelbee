import React, { useEffect } from 'react';
import Breadcrumb from '@/components/common/Breadcrumb';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';

const AboutPage = () => {
  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
    
    // Set document title
    document.title = 'About Us - Lanka Travel Bee';
  }, []);

  return (
    <>
        <Helmet>
          <title>About Us - Lanka Travel Bee</title>
          <meta name="description" content="Learn about Lanka Travel Bee, the premier tour operator in Sri Lanka offering personalized travel experiences, car rentals, and tour packages." />
          <meta name="keywords" content="about Lanka Travel Bee, Sri Lanka tour operator, Sri Lanka travel company" />
        </Helmet>

         {/* Hero Section with Breadcrumb */}
         <div className="bg-gradient-to-r from-primary to-primary/80 text-white">
          <div className="container mx-auto rounded-lg px-4 py-16 md:py-24">
            <Breadcrumb 
              title="About Us"
              items={[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' }
              ]}
              lightMode
            />
          </div>
        </div>
        
      <div className="container mx-auto px-4 py-8 md:py-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto"
        >
       
          <div className="bg-lime-500 rounded-2xl p-8 text-white mb-12">
          <span className="text-xs uppercase tracking-wider font-medium bg-white/20 px-2 py-1 rounded-full inline-block mb-3">
            SPECIAL PROGRAM
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">About Us</h2>
          <p className="text-xl opacity-90 max-w-2xl mb-6">
              Welcome to Lanka Travel Bee, your trusted partner for discovering the wonders of Sri Lanka. 
              We are passionate about showcasing the beauty, culture, and diversity of our island paradise 
              to travelers from around the world.
            </p>
            </div>


            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl mb-12">

            <h2 className="text-3xl font-semibold mb-6 text-gray-800">Our Story</h2>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Founded with a vision to provide authentic and memorable travel experiences, Lanka Travel Bee 
              has grown from a small local initiative to a comprehensive travel service provider. Our journey 
              began with a simple belief: that every traveler deserves a personalized experience that captures 
              the true essence of Sri Lanka.
            </p>

            <div className="my-12 rounded-2xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
              <img 
                src="/images/about-us.avif" 
                alt="Lanka Travel Bee Team"
                className="w-full h-auto object-cover rounded-2xl transform hover:scale-105 transition-transform duration-300"
                onError={(e) => {
                  e.target.src = '/images/default_tour_image.jpg';
                }}
              />
            </div>

            <h2 className="text-3xl font-semibold mb-6 text-gray-800">What Sets Us Apart</h2>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {[
                "Personalized Service: We tailor each itinerary to meet your specific interests and preferences.",
                "Local Expertise: Our guides and planners are knowledgeable locals who provide authentic insights.",
                "Quality Assurance: We maintain high standards in all aspects of your journey.",
                "Sustainable Tourism: We are committed to responsible travel practices.",
                "Value for Money: We provide exceptional experiences at competitive prices.",
                "24/7 Support: We're always here to assist you during your journey."
              ].map((item, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded-lg hover:shadow-md transition-shadow">
                  <p className="text-gray-700">{item}</p>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-semibold mb-6 text-gray-800">Our Services</h2>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {[
                "Customized Tour Packages",
                "Car Rental Services",
                "Special Interest Tours",
                "Airport Transfers",
                "Accommodation Bookings",
                "Cultural Experiences"
              ].map((service, index) => (
                <div key={index} className="bg-primary/5 p-6 rounded-xl text-center hover:bg-primary/10 transition-colors">
                  <h3 className="font-semibold text-primary">{service}</h3>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-semibold mb-6 text-gray-800">Our Commitment</h2>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              We are committed to creating unforgettable travel experiences while supporting local communities 
              and preserving Sri Lanka's natural beauty and cultural heritage. Your satisfaction and safety 
              are our top priorities, and we strive to exceed your expectations at every step of your journey.
            </p>
            
            <div className="mt-12 text-center">
              <a href="/contact" 
                className="bg-primary hover:bg-primary/90 text-white font-semibold py-4 px-12 rounded-full 
                transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1">
                Start Your Journey With Us
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default AboutPage;