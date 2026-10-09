'use client';
/* @refresh reset */
import React, { useState, useEffect, useCallback } from 'react';
import DatePicker from 'react-datepicker';
import DOMPurify from 'dompurify';
import { motion } from 'framer-motion';
import { useRouter, useSearchParams } from 'next/navigation';
import "react-datepicker/dist/react-datepicker.css";
import { trackFormSubmission } from '@/utils/gtm';

// Move FormField outside to prevent recreation on each render
const FormField = React.memo(({ 
  label, 
  name, 
  type = 'text', 
  placeholder, 
  required = false, 
  icon = null,
  tooltip = null,
  formData,
  errors,
  handleInputChange
}) => (
  <div className="space-y-2">
    <div className="flex items-center justify-between">
      <label className="block text-gray-700 text-sm font-semibold">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {tooltip && (
        <div className="group relative">
          <svg className="w-4 h-4 text-gray-400 cursor-help" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
          </svg>
          <div className="absolute right-0 top-6 w-64 p-2 bg-gray-800 text-white text-xs rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10">
            {tooltip}
          </div>
        </div>
      )}
    </div>
    <div className="relative">
      {icon && (
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
          {icon}
        </div>
      )}
      <input
        type={type}
        name={name}
        value={formData[name] || ''}
        onChange={handleInputChange}
        required={required}
        autoComplete="off"
        className={`w-full ${icon ? 'pl-10' : 'pl-4'} pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 bg-gray-50 hover:bg-white ${
          errors[name] ? 'border-red-500 ring-1 ring-red-500' : 'border-gray-300'
        }`}
        placeholder={placeholder}
      />
    </div>
    {errors[name] && (
      <motion.p
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-red-500 text-sm flex items-center"
      >
        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
        {errors[name]}
      </motion.p>
    )}
  </div>
));

FormField.displayName = 'FormField';

export const EnhancedQuoteForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const carName = searchParams.get('carName');
  const serviceName = searchParams.get('service');
  const excursionSlug = searchParams.get('excursion');
  const excursionName = searchParams.get('name');
  
  // Initialize form data with useMemo to prevent resets during hot reload
  const initialFormData = React.useMemo(() => ({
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
  }), [carName, serviceName, excursionSlug, excursionName]);
  
  const [formData, setFormData] = useState(initialFormData);
  
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitCount, setSubmitCount] = useState(0);
  const [lastSubmitTime, setLastSubmitTime] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    console.log('Input change:', { name, value }); // Debug log
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  }, [errors]);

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
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    if (!checkRateLimit()) return;
    
    setIsLoading(true);
    setShowAlert(false);
    
    try {
      const sanitizedData = sanitizeData(formData);
      
      const formattedData = {
        ...sanitizedData,
        date_from: sanitizedData.date_from instanceof Date 
          ? sanitizedData.date_from.toISOString().split('T')[0] 
          : new Date().toISOString().split('T')[0],
        date_to: sanitizedData.date_to instanceof Date 
          ? sanitizedData.date_to.toISOString().split('T')[0] 
          : new Date().toISOString().split('T')[0]
      };
      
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
        car_name: formattedData.car_name || '',
        tour_name: formattedData.tour_name || ''
      };
      
      if (formattedData.car_id && !isNaN(parseInt(formattedData.car_id))) {
        requestData.car_id = parseInt(formattedData.car_id);
      }
      
      if (formattedData.tour_id && !isNaN(parseInt(formattedData.tour_id))) {
        requestData.tour_id = parseInt(formattedData.tour_id);
      }
      
      const response = await fetch('/api/quotes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData)
      });
      
      const responseText = await response.text();
      let responseData;
      
      try {
        responseData = JSON.parse(responseText);
      } catch (e) {
        throw new Error('Server returned an invalid response');
      }
      
      if (response.ok && responseData.success) {
        trackFormSubmission('quote_request', 'success');
        if (typeof window !== 'undefined') {
          sessionStorage.setItem('formSubmissionData', JSON.stringify({
            formData: sanitizedData,
            emailStatus: responseData.email_sent === false ? 'failed' : 'sent'
          }));
        }
        router.push('/thank-you');
      } else {
        trackFormSubmission('quote_request', 'error');
        setAlertMessage('There was an error submitting your request. Please try again.');
        setShowAlert(true);
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setAlertMessage('Network error. Please try again or contact us directly at info@lankatravelbee.com.');
      setShowAlert(true);
      trackFormSubmission('quote_request', 'error');
    } finally {
      setIsLoading(false);
      setLastSubmitTime(Date.now());
      setSubmitCount(prev => prev + 1);
    }
  };

  useEffect(() => {
    document.title = 'Request a Free Quote - Lanka Travel Bee';
    window.scrollTo(0, 0);
    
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
    <div className="bg-gray-50 min-h-screen py-12 pb-28 sm:pb-24">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Form Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4">
            Request Your Free Quote
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-6 max-w-3xl mx-auto">
            Let us create your perfect Sri Lankan adventure. Get a personalized quote in minutes.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 text-sm text-gray-500">
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span>Free & No Obligation</span>
            </div>
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
              </svg>
              <span>Quick Response</span>
            </div>
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Expert Guidance</span>
            </div>
          </div>
        </motion.div>

        {/* Progress Steps */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center justify-center space-x-4 md:space-x-8">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                1
              </div>
              <span className="ml-2 text-sm md:text-base font-medium text-gray-700">Personal Info</span>
            </div>
            <div className="w-12 md:w-20 h-1 bg-green-600 rounded"></div>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                2
              </div>
              <span className="ml-2 text-sm md:text-base font-medium text-gray-700">Trip Details</span>
            </div>
            <div className="w-12 md:w-20 h-1 bg-green-600 rounded"></div>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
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

        <form id="quote-form" onSubmit={handleSubmit} className="w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Personal Information Card */}
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-gray-800">
                  Personal Information
                </h3>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    key="first_name"
                    label="First Name"
                    name="first_name"
                    placeholder="Enter your first name"
                    required
                    icon={<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg>}
                    formData={formData}
                    errors={errors}
                    handleInputChange={handleInputChange}
                  />
                  <FormField
                    label="Last Name"
                    name="last_name"
                    placeholder="Enter your last name"
                    required
                    icon={<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg>}
                    formData={formData}
                    errors={errors}
                    handleInputChange={handleInputChange}
                  />
                </div>
                
                <FormField
                  label="Country"
                  name="country"
                  placeholder="Enter your country"
                  icon={<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3 6a3 3 0 013-3h10a1 1 0 01.8 1.6L14.25 8l2.55 3.4A1 1 0 0116 13H6a1 1 0 00-1 1v3a1 1 0 11-2 0V6z" clipRule="evenodd" /></svg>}
                  tooltip="This helps us provide location-specific recommendations and pricing"
                  formData={formData}
                  errors={errors}
                  handleInputChange={handleInputChange}
                />

                <FormField
                  label="Email Address"
                  name="email"
                  type="email"
                  placeholder="Enter your email address"
                  required
                  icon={<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" /><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" /></svg>}
                  formData={formData}
                  errors={errors}
                  handleInputChange={handleInputChange}
                />

                <FormField
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  required
                  icon={<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg>}
                  tooltip="We'll use this to contact you about your quote"
                  formData={formData}
                  errors={errors}
                  handleInputChange={handleInputChange}
                />
              </div>
            </motion.div>

            {/* Trip Details Card */}
            <motion.div 
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-gray-800">
                  Trip Details
                </h3>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-gray-700 text-sm font-semibold">
                      Number of Adults
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        name="num_adults"
                        value={formData.num_adults}
                        onChange={handleInputChange}
                        min="1"
                        className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-gray-50 hover:bg-white border-gray-300"
                      />
                      <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="block text-gray-700 text-sm font-semibold">
                      Number of Children
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        name="num_children"
                        value={formData.num_children}
                        onChange={handleInputChange}
                        min="0"
                        className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-gray-50 hover:bg-white border-gray-300"
                      />
                      <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-.994.89l-1 9A1 1 0 004 18h12a1 1 0 00.994-1.11l-1-9A1 1 0 0015 7h-1V6a4 4 0 00-4-4zm2 5V6a2 2 0 10-4 0v1h4zm-6 3a1 1 0 112 0 1 1 0 01-2 0zm7-1a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-gray-700 text-sm font-semibold">
                      Start Date
                    </label>
                    <DatePicker
                      selected={formData.date_from}
                      onChange={(date) => handleDateChange(date, 'date_from')}
                      minDate={new Date()}
                      className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 bg-gray-50 hover:bg-white border-gray-300"
                      dateFormat="MMMM d, yyyy"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="block text-gray-700 text-sm font-semibold">
                      End Date
                    </label>
                    <DatePicker
                      selected={formData.date_to}
                      onChange={(date) => handleDateChange(date, 'date_to')}
                      minDate={formData.date_from}
                      className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 bg-gray-50 hover:bg-white border-gray-300"
                      dateFormat="MMMM d, yyyy"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-gray-700 text-sm font-semibold">
                    Additional Details
                  </label>
                  <div className="relative">
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-gray-50 hover:bg-white border-gray-300 resize-none"
                      placeholder="Tell us about your preferences, special requirements, or any questions you have..."
                    />
                  </div>
                  <p className="text-sm text-gray-500">
                    Optional: Share any specific interests, dietary requirements, accessibility needs, or special occasions.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Submit Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-12 text-center"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Ready to Start Your Sri Lankan Adventure?
              </h3>
              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                Our travel experts will review your request and get back to you within 24 hours with a personalized quote and recommendations.
              </p>

              <div className="flex items-center justify-center space-x-6 text-sm text-gray-500">
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Secure & Private</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  <span>24hr Response</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-purple-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>No Obligation</span>
                </div>
              </div>
            </div>
          </motion.div>
        </form>
      </div>
    </div>

    {/* Sticky bottom CTA bar — keeps the submit action reachable while the form scrolls */}
    <div className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
      <div className="container mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-4">
        <div className="hidden sm:block text-sm text-gray-600">
          <span className="font-semibold text-gray-800">Free &amp; no obligation</span> · 24hr response
        </div>
        <button
          type="submit"
          form="quote-form"
          disabled={isLoading}
          className={`
            w-full sm:w-auto bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800
            text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:shadow-xl
            transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-green-300
            ${isLoading ? 'opacity-75 cursor-not-allowed' : ''}
            flex items-center justify-center space-x-3
          `}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <span>Processing Request...</span>
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.293l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
              </svg>
              <span>Get My Free Quote</span>
            </>
          )}
        </button>
      </div>
    </div>
    </>
  );
};

export default EnhancedQuoteForm;