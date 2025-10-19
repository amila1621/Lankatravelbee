// src/services/vehicle.js
import api from './api';

export const VehicleService = {
  /**
   * Fetches vehicles by category
   * @param {string} category - Category slug (e.g. 'cars', 'vans', 'buses', 'luxury-cars')
   * @returns {Promise<Array>} - List of vehicles in the category
   */
  getVehiclesByCategory: async (category) => {
    try {
      console.log('Fetching vehicles for category:', category);
      const response = await api.get(`/vehicles/${category}`);
      
      // Log raw response for debugging
      console.log('Raw API response:', response);
      console.log('Category vehicles response data type:', typeof response.data);
      
      // Handle different response formats
      if (response.data === null || response.data === undefined) {
        console.warn('API returned null or undefined data');
        return [];
      }
      
      // Return the response data for processing in the component
      return response.data;
    } catch (error) {
      console.error(`Error fetching vehicles for category ${category}:`, error);
      throw error;
    }
  },

  /**
   * Fetches a single vehicle by ID
   * @param {number|string} id - Vehicle ID
   * @returns {Promise<Object>} - Vehicle details
   */
  getVehicleById: async (id) => {
    try {
      const response = await api.get(`/vehicle/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching vehicle with id ${id}:`, error);
      throw error;
    }
  },

  /**
   * Submit a vehicle rental inquiry
   * @param {Object} inquiry - Inquiry data
   * @returns {Promise<Object>} - Response data
   */
  submitRentalInquiry: async (inquiry) => {
    try {
      const response = await api.post('/vehicle-rental-inquiries', inquiry);
      return response.data;
    } catch (error) {
      console.error('Error submitting vehicle rental inquiry:', error);
      throw error;
    }
  }
};

export default VehicleService;
