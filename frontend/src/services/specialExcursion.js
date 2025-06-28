// src/services/specialExcursion.js

import api from './api';

export const SpecialExcursionService = {
  /**
   * Fetches all special excursions with optional pagination
   * @param {Object} params - Query parameters
   * @param {number} params.page - Page number
   * @param {number} params.per_page - Number of excursions per page
   * @returns {Promise<Object>} - Special excursions data and pagination info
   */
  getAllSpecialExcursions: async (params = {}) => {
    try {
      const response = await api.get('/special-excursions', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching special excursions:', error);
      throw error;
    }
  },

  /**
   * Fetches a single special excursion by slug
   * @param {string} slug - Special excursion slug identifier
   * @returns {Promise<Object>} - Special excursion details
   */
  getSpecialExcursionBySlug: async (slug) => {
    try {
      console.log(`Fetching special excursion with slug: ${slug}`);
      const response = await api.get(`/special-excursion/${slug}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching special excursion with slug ${slug}:`, error);
      throw error;
    }
  },

  /**
   * Submits a special excursion inquiry/quote request
   * @param {Object} inquiryData - Inquiry data
   * @returns {Promise<Object>} - Response data
   */
  submitInquiry: async (inquiryData) => {
    try {
      const response = await api.post('/quotes', inquiryData);
      return response.data;
    } catch (error) {
      console.error('Error submitting special excursion inquiry:', error);
      throw error;
    }
  }
};

export default SpecialExcursionService;
