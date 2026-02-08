'use client';
import React, { useState, useEffect } from 'react';
import DatePicker from 'react-datepicker';
import DOMPurify from 'dompurify';
import { motion } from 'framer-motion';
import { useRouter, useSearchParams } from 'next/navigation';
import "react-datepicker/dist/react-datepicker.css";
import Breadcrumb from '@/components/common/Breadcrumb';
import { TourService } from '@/lib/tour';
import { trackFormSubmission } from '@/utils/gtm';

export const RequestQuote = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const carName = searchParams.get('carName');
  const serviceName = searchParams.get('service');
  const excursionSlug = searchParams.get('excursion');
  const excursionName = searchParams.get('name');
  
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    country: '',
    email: '',
    phone: '',
    num_adults: 1,
    num_children: 0,
    date_from: new Date(),
    date_to: new Date(),
    message: carName ? `I'm interested in renting the ${carName}` : 
             excursionName ? `I'm interested in the ${excursionName} special excursion` :
             serviceName ? `I'm interested in your ${serviceName} service` : '',
    car_id: '',
    tour_id: '',
    car_name: carName || '',
    tour_name: '',
    service_type: serviceName || '',
    excursion_slug: excursionSlug || '',
    excursion_name: excursionName || ''
  });
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitCount, setSubmitCount] = useState(0);
  const [lastSubmitTime, setLastSubmitTime] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleDateChange = (date, field) => {
    setFormData(prev => ({
      ...prev,
      [field]: date
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.first_name.trim()) newErrors.first_name = 'First name is required';
    if (!formData.last_name.trim()) newErrors.last_name = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    // Removed the message validation that was here
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Sanitize input data
  const sanitizeData = (data) => {
    const sanitizedData = {};
    Object.keys(data).forEach(key => {
      if (typeof data[key] === 'string') {
        sanitizedData[key] = DOMPurify.sanitize(data[key].trim());
      } else {
        sanitizedData[key] = data[key];
      }
    });
    return sanitizedData;
  };

  // Rate limiting check
  const checkRateLimit = () => {
    const now = Date.now();
    const timeWindow = 1000 * 60 * 5; // 5 minutes
    const maxAttempts = 3;

    if (lastSubmitTime && (now - lastSubmitTime) < timeWindow) {
      if (submitCount >= maxAttempts) {
        setAlertMessage('Too many attempts. Please try again later.');
        return false;
      }
    } else {
      setSubmitCount(0);
    }
    return true;
  };

  // Add a function to get CSRF token if needed in the future
  const getCsrfToken = async () => {
    try {
      const response = await fetch('https://lankatravelbee.com/get-csrf-token', {
        credentials: 'include'
      });
      const data = await response.json();
      return data.csrf_token;
    } catch (error) {
      console.error('Failed to get CSRF token:', error);
      return null;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    if (!checkRateLimit()) return;
    
    setIsLoading(true);
    setShowAlert(false);
    try {
      const sanitizedData = sanitizeData(formData);
      
      // Format dates properly for API
      const formattedData = {
        ...sanitizedData,
        date_from: sanitizedData.date_from instanceof Date 
          ? sanitizedData.date_from.toISOString().split('T')[0] 
          : new Date().toISOString().split('T')[0],
        date_to: sanitizedData.date_to instanceof Date 
          ? sanitizedData.date_to.toISOString().split('T')[0] 
          : new Date().toISOString().split('T')[0]
      };
      
      console.log('Submitting form data:', formattedData);
      
      // Prepare the data according to the actual database schema
      // Fields must match what's in the database
      const requestData = {
        first_name: formattedData.first_name,
        last_name: formattedData.last_name,
        email: formattedData.email,
        phone: formattedData.phone,
        num_adults: parseInt(formattedData.num_adults) || 1,
        num_children: parseInt(formattedData.num_children) || 0,
        date_from: formattedData.date_from,
        date_to: formattedData.date_to,
        country: formattedData.country || 'Not specified',
        message: formattedData.message || '',
        // Include car_name and tour_name for email purposes
        car_name: formattedData.car_name || '',
        tour_name: formattedData.tour_name || ''
      };
      
      // Only include car_id and tour_id if they're valid numbers
      if (formattedData.car_id && !isNaN(parseInt(formattedData.car_id))) {
        requestData.car_id = parseInt(formattedData.car_id);
      }
      
      if (formattedData.tour_id && !isNaN(parseInt(formattedData.tour_id))) {
        requestData.tour_id = parseInt(formattedData.tour_id);
      }
      
      const response = await fetch('https://lankatravelbee.com/api/quotes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData)
      });
      
      // Log response for debugging
      const responseText = await response.text();
      console.log('Response status:', response.status);
      console.log('Response text:', responseText);
      
      let responseData;
      try {
        responseData = JSON.parse(responseText);
      } catch (e) {
        console.error('Failed to parse response as JSON:', e);
        throw new Error('Server returned an invalid response');
      }
      
      if (response.ok && responseData.success) {
        // Track successful form submission
        trackFormSubmission('quote_request', 'success');
        // Navigate to thank you page on success
        // Store form data in sessionStorage for the thank you page
        if (typeof window !== 'undefined') {
          sessionStorage.setItem('formSubmissionData', JSON.stringify({
            formData: sanitizedData,
            emailStatus: responseData.email_sent === false ? 'failed' : 'sent'
          }));
        }
        router.push('/thank-you');
      } else {
        // ...existing error handling code...
        // Track failed submission
        trackFormSubmission('quote_request', 'error');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setAlertMessage('Network error. Please try again or contact us directly at info@lankatravelbee.com.');
      setShowAlert(true);
      // Track failed submission
      trackFormSubmission('quote_request', 'error');
    } finally {
      setIsLoading(false);
      setLastSubmitTime(Date.now());
      setSubmitCount(prev => prev + 1);
    }
  };

  const inputClasses = (fieldName) => `
    form-control
    ${errors[fieldName] 
      ? 'is-invalid border-red-500' 
      : ''}
  `;

  useEffect(() => {
    // Set document title when component mounts
    document.title = 'Request a Free Quote - Lanka Travel Bee';
    
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
    
    // Update message if car name is present in URL
    if (carName && !formData.message) {
      setFormData(prev => ({
        ...prev,
        message: `I'm interested in renting the ${carName}`,
        car_name: carName
      }));
    }
  }, [carName]);

  return (
    <>
      {/* Modern Hero Header */}
      <div className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{
            backgroundImage: "url('/images/request-quote-inner.avif')"
          }}
        />
        <div className="relative container mx-auto px-4 py-16 md:py-24">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
                Request Your Free Quote
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 mb-6 max-w-3xl mx-auto">
                Let us create your perfect Sri Lankan adventure. Get a personalized quote in minutes.
              </p>
              <div className="flex items-center justify-center space-x-8 text-blue-200">
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>Free & No Obligation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  <span>Quick Response</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Expert Guidance</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Breadcrumb */}
        <div className="relative bg-white/10 backdrop-blur-sm border-t border-white/20">
          <div className="container mx-auto px-4 py-4">
            <Breadcrumb />
          </div>
        </div>
      </div>
    
      {/* Main Form Section */}
      <div className="bg-gray-50 min-h-screen py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Progress Steps */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="flex items-center justify-center space-x-4 md:space-x-8">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  1
                </div>
                <span className="ml-2 text-sm md:text-base font-medium text-gray-700">Personal Info</span>
              </div>
              <div className="w-12 md:w-20 h-1 bg-blue-600 rounded"></div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  2
                </div>
                <span className="ml-2 text-sm md:text-base font-medium text-gray-700">Trip Details</span>
              </div>
              <div className="w-12 md:w-20 h-1 bg-blue-600 rounded"></div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  3
                </div>
                <span className="ml-2 text-sm md:text-base font-medium text-gray-700">Submit</span>
              </div>
            </div>
          </motion.div>

          {showAlert && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-green-50 border border-green-200 text-green-800 px-6 py-4 rounded-lg mb-8 shadow-sm"
            >
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                {alertMessage}
              </div>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Personal Information Card */}
              <motion.div 
                initial={{ x: -20 }}
                animate={{ x: 0 }}
                className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                    <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-800">
                    Personal Information
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 text-sm font-semibold mb-3">
                      First Name *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        name="first_name"
                        value={formData.first_name}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 bg-gray-50 hover:bg-white ${
                          errors.first_name ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="Enter your first name"
                      />
                    </div>
                    {errors.first_name && (
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-red-500 text-sm mt-2 flex items-center"
                      >
                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        {errors.first_name}
                      </motion.p>
                    )}
                  </div>
                  <div>
                    <label className="block text-gray-700 text-sm font-semibold mb-3">
                      Last Name *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        name="last_name"
                        value={formData.last_name}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 bg-gray-50 hover:bg-white ${
                          errors.last_name ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="Enter your last name"
                      />
                    </div>
                  {errors.last_name && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-red-500 text-xs mt-1"
                    >
                      {errors.last_name}
                    </motion.p>
                  )}
                </div>
              </div>
              
              <div className="mt-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Country
                </label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleInputChange}
                  className={inputClasses('country')}
                  placeholder="Enter your country"
                />
                {errors.country && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-red-500 text-xs mt-1"
                  >
                    {errors.country}
                  </motion.p>
                )}
              </div>

              <div className="mt-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={inputClasses('email')}
                  placeholder="Enter your email address"
                />
                {errors.email && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-red-500 text-xs mt-1"
                  >
                    {errors.email}
                  </motion.p>
                )}
              </div>

              <div className="mt-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={inputClasses('phone')}
                  placeholder="Enter your phone number"
                />
                {errors.phone && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-red-500 text-xs mt-1"
                  >
                    {errors.phone}
                  </motion.p>
                )}
              </div>
            </motion.div>

            {/* Trip Details Card */}
            <motion.div 
              initial={{ x: 20 }}
              animate={{ x: 0 }}
              className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
            >
              <h3 className="text-xl font-semibold mb-4">Trip Details</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 text-sm font-bold mb-2">
                    Number of Adults
                  </label>
                  <input
                    type="number"
                    name="num_adults"
                    value={formData.num_adults}
                    onChange={handleInputChange}
                    min="1"
                    className={inputClasses('num_adults')}
                  />
                  {errors.num_adults && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-red-500 text-xs mt-1"
                    >
                      {errors.num_adults}
                    </motion.p>
                  )}
                </div>
                <div>
                  <label className="block text-gray-700 text-sm font-bold mb-2">
                    Number of Children
                  </label>
                  <input
                    type="number"
                    name="num_children"
                    value={formData.num_children}
                    onChange={handleInputChange}
                    min="0"
                    className={inputClasses('num_children')}
                  />
                  {errors.num_children && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-red-500 text-xs mt-1"
                    >
                      {errors.num_children}
                    </motion.p>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="block text-gray-700 text-sm font-bold mb-2">
                    Start Date
                  </label>
                  <DatePicker
                    selected={formData.date_from}
                    onChange={(date) => handleDateChange(date, 'date_from')}
                    minDate={new Date()}
                    className="form-control"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 text-sm font-bold mb-2">
                    End Date
                  </label>
                  <DatePicker
                    selected={formData.date_to}
                    onChange={(date) => handleDateChange(date, 'date_to')}
                    minDate={formData.date_from}
                    className="form-control"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="4"
                  className="form-control"
                  placeholder="Enter any additional details or requirements (optional)"
                />
                {errors.message && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-red-500 text-xs mt-1"
                  >
                    {errors.message}
                  </motion.p>
                )}
              </div>
            </motion.div>
          </div>

          <motion.div 
            className="mt-6 text-center"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <button
              type="submit"
              disabled={isLoading}
              className={`
                bg-primary hover:bg-primary-color-hover text-white font-bold
                py-3 px-8 rounded-full focus:outline-none transition-all duration-300
                ${isLoading ? 'opacity-75 cursor-not-allowed' : ''}
                flex items-center justify-center space-x-2
              `}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Processing...</span>
                </>
              ) : (
                'Submit Free Quote Request'
              )}
            </button>
          </motion.div>
        </form>
      </motion.div>
    </>
  );
};

export default RequestQuote;