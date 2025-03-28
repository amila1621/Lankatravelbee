// src/services/tour.js

import api from './api';

export const TourService = {
  /**
   * Fetches all tours with optional pagination and filtering
   * @param {Object} params - Query parameters
   * @param {number} params.page - Page number
   * @param {number} params.limit - Number of tours per page
   * @param {string} params.category - Filter by category
   * @returns {Promise<Object>} - Tours data and pagination info
   */
  getAllTours: async (params = {}) => {
    try {
      const response = await api.get('/tours', { params });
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
      return response.data;
    } catch (error) {
      console.error('Error fetching tour categories:', error);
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
      console.error(`Error fetching subcategories for ${parentSlug}:`, error);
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
      const response = await api.get(`/tour/${slug}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching tour with slug ${slug}:`, error);
      throw error;
    }
  },

  /**
   * Fetches tours by category slug
   * @param {string} categorySlug - Category slug
   * @returns {Promise<Object>} - Tours in the specified category
   */
  getToursByCategory: async (categorySlug) => {
    try {
      const response = await api.get(`/tour-packages/${categorySlug}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching tours for category ${categorySlug}:`, error);
      throw error;
    }
  },
  
  /**
   * Fetches tours by category ID with pagination
   * @param {number} categoryId - Category ID
   * @param {number} page - Page number
   * @param {number} perPage - Number of tours per page
   * @returns {Promise<Object>} - Tours in the specified category
   */
  getToursByCategoryId: async (categoryId, page = 1, perPage = 12) => {
    try {
      const response = await api.get(`/category-tours/${categoryId}`, {
        params: { page, per_page: perPage }
      });
      return response.data;
    } catch (error) {
      console.error(`Error fetching tours for category ID ${categoryId}:`, error);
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
      const response = await api.get('/tours/featured', { params: { limit } });
      return response.data;
    } catch (error) {
      console.error('Error fetching featured tours:', error);
      throw error;
    }
  },

  /**
   * Searches tours by keyword
   * @param {string} query - Search query
   * @returns {Promise<Object>} - Search results
   */
  searchTours: async (query) => {
    try {
      const response = await api.get('/tours/search', { params: { query } });
      return response.data;
    } catch (error) {
      console.error(`Error searching tours with "${query}":`, error);
      throw error;
    }
  },
  
  /**
   * Submits a tour inquiry/quote request
   * @param {Object} inquiryData - Inquiry data
   * @returns {Promise<Object>} - Response data
   */
  submitInquiry: async (inquiryData) => {
    try {
      const response = await api.post('/quotes', inquiryData);
      return response.data;
    } catch (error) {
      console.error('Error submitting tour inquiry:', error);
      throw error;
    }
  },

  /**
   * Gets search suggestions based on query
   * @param {string} query - Search query
   * @returns {Promise<Object>} - Search suggestions
   */
  getSearchSuggestions: async (query) => {
    try {
      const response = await api.get('/search-suggestions', { params: { q: query } });
      return response.data;
    } catch (error) {
      console.error('Error getting search suggestions:', error);
      throw error;
    }
  }
};

export default TourService;