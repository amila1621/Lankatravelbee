import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';

export const ThankYou = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const formData = location.state?.formData;

  useEffect(() => {
    // Set a timeout to navigate if no form data is present
    // This gives time for any potentially slow state updates to occur
    const timer = setTimeout(() => {
      if (!formData) {
        // Don't redirect users if they access this page directly
        // navigate('/request-quote');
      }
    }, 500);
    
    return () => clearTimeout(timer);
  }, [formData, navigate]);

  // If there's still no form data, show a fallback thank you message
  // This handles cases where the user refreshes the thank you page
  const renderFallbackContent = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="container mx-auto px-4 py-8 text-center"
    >
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-20 h-20 bg-green-100 rounded-full mx-auto mb-6 flex items-center justify-center"
        >
          <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
        </motion.div>

        <h1 className="text-3xl font-bold text-gray-800 mb-4">Thank You!</h1>
        <p className="text-lg text-gray-600 mb-6">
          We've received your quote request and will get back to you soon.
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/')}
          className="bg-primary hover:bg-primary-color-hover text-white font-bold py-3 px-8 rounded-full"
        >
          Return to Home
        </motion.button>
      </div>
    </motion.div>
  );

  if (!formData) return renderFallbackContent();

  return (
    <>
      <Helmet>
        <title>Thank You for Your Request - Lanka Travel Bee</title>
        <meta name="description" content="Thank you for submitting your quote request with Lanka Travel Bee. Our team will contact you shortly to discuss your Sri Lanka travel plans." />
      </Helmet>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="container mx-auto px-4 py-8 text-center"
      >
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-20 h-20 bg-green-100 rounded-full mx-auto mb-6 flex items-center justify-center"
          >
            <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
          </motion.div>

          <h1 className="text-3xl font-bold text-gray-800 mb-4">Thank You!</h1>
          <p className="text-lg text-gray-600 mb-6">
            We've received your quote request and will get back to you soon at {formData.email}
          </p>

          <div className="bg-gray-50 rounded-lg p-6 mb-6 text-left">
            <h2 className="text-xl font-semibold mb-4">Request Details:</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Name</p>
                <p className="font-medium">{formData.first_name} {formData.last_name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Travel Dates</p>
                <p className="font-medium">
                  {formData.date_from instanceof Date 
                    ? formData.date_from.toLocaleDateString() 
                    : new Date(formData.date_from).toLocaleDateString()} - 
                  {formData.date_to instanceof Date 
                    ? formData.date_to.toLocaleDateString() 
                    : new Date(formData.date_to).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/')}
            className="bg-primary hover:bg-primary-color-hover text-white font-bold py-3 px-8 rounded-full"
          >
            Return to Home
          </motion.button>
        </div>
      </motion.div>
    </>
  );
};

export default ThankYou;
