// src/services/tour.js

import api from './api';

export const TourService = {
  /**
   * Fetches all tours with optional pagination
   * @param {Object} params - Query parameters
   * @param {number} params.page - Page number
   * @param {number} params.limit - Number of tours per page
   * @param {string} params.category - Filter by category
   * @returns {Promise<Object>} - Tours data and pagination info
   */
  getAllTours: async (params = {}) => {
    try {
      // console.log('Calling API with params:', params);
      const response = await api.get('/tours', { params });
      // console.log('API raw response:', response);
      
      // Check what data looks like
      // console.log('API data:', response.data);
      
      return response.data;
    } catch (error) {
      console.error('Error fetching tours:', error);
      throw error;
    }
  },

  /**
   * Fetches parent tour categories
   * @returns {Promise<Array>} - List of parent categories
   */
  getParentCategories: async () => {
    try {
      const response = await api.get('/tour-categories');
      // Return the data directly without nested "data" property
      return response.data;
    } catch (error) {
      console.error('Error fetching tour parent categories:', error);
      throw error;
    }
  },

  /**
   * Fetches subcategories, optionally filtered by parent
   * @param {number} parentId - Optional parent category ID
   * @returns {Promise<Array>} - List of subcategories
   */
  getSubCategories: async (parentId) => {
    try {
      const response = await api.get(`/tour-sub-categories${parentId ? `?parent=${parentId}` : ''}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching tour subcategories:', error);
      throw error;
    }
  },

  /**
   * Fetches subcategories by parent category slug
   * @param {string} parentSlug - Parent category slug
   * @returns {Promise<Object>} - Parent category and its subcategories
   */
  getSubcategoriesByParent: async (parentSlug) => {
    try {
      const response = await api.get(`/tour-categories/${parentSlug}/subcategories`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching subcategories for parent ${parentSlug}:`, error);
      throw error;
    }
  },

  /**
   * Fetches a single tour by slug
   * @param {string} slug - Tour slug identifier
   * @returns {Promise<Object>} - Tour details
   */
  getTourBySlug: async (slug) => {
    try {
      console.log(`Fetching tour with slug: ${slug}`);
      // Update to use the endpoint defined in the Flask API
      const response = await api.get(`/tour/${slug}`);
      console.log('Tour data received:', response.data);
      return response.data;
    } catch (error) {
      console.error(`Error fetching tour with slug ${slug}:`, error);
      if (error.response) {
        console.error('Response status:', error.response.status);
        console.error('Response data:', error.response.data);
      }
      throw error;
    }
  },

  /**
   * Fetches tours by category
   * @param {string} category - Category slug
   * @returns {Promise<Object>} - Tours in the specified category
   */
  getToursByCategory: async (category) => {
    try {
      const response = await api.get(`/tour-packages/${category}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching tours for category ${category}:`, error);
      throw error;
    }
  },

  /**
   * Fetches filtered tours based on provided criteria
   * @param {Object} filters - Filter criteria
   * @returns {Promise<Object>} - Filtered tours data
   */
  getFilteredTours: async (filters) => {
    try {
      // Use GET method with query parameters for filtering
      const response = await api.get('/tours', { params: filters });
      
      // Return the data from the response
      return response.data;
    } catch (error) {
      console.error('Error fetching filtered tours:', error);
      throw error;
    }
  },

  /**
   * Submits a tour inquiry/quote request
   * @param {Object} inquiry - Inquiry data
   * @returns {Promise<Object>} - Response data
   */
  submitInquiry: async (inquiry) => {
    try {
      const response = await api.post('/request-quote', inquiry);
      return response.data;
    } catch (error) {
      console.error('Error submitting tour inquiry:', error);
      throw error;
    }
  },

  /**
   * Fetches featured or popular tours
   * @param {number} limit - Number of tours to fetch
   * @returns {Promise<Object>} - Featured tours data
   */
  getFeaturedTours: async (limit = 6) => {
    try {
      // Try to get featured tours first
      const response = await api.get('/tours/featured', { 
        params: { limit } 
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching featured tours:', error);
      // Fall back to regular tours if featured endpoint doesn't exist
      return TourService.getAllTours({ limit });
    }
  },

  /**
   * Searches tours by keyword
   * @param {string} query - Search query
   * @returns {Promise<Object>} - Search results
   */
  searchTours: async (query) => {
    try {
      const response = await api.get('/tours/search', { 
        params: { query } 
      });
      return response.data;
    } catch (error) {
      console.error(`Error searching tours with query "${query}":`, error);
      throw error;
    }
  }
};

export default TourService;