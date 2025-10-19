// src/services/car.js
import api from './api';

export const CarService = {
  // Get all cars
  getAllCars: async (params = {}) => {
    try {
      console.log('Fetching all cars with params:', params);
      const response = await api.get('/cars', { params });
      console.log('Cars API response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching cars:', error);
      if (error.response) {
        console.error('Response status:', error.response.status);
        console.error('Response data:', error.response.data);
      }
      throw error;
    }
  },

  // Get cars by category
  getCarsByCategory: async (category) => {
    try {
      // Using the main cars endpoint with category as a query parameter
      // instead of a separate endpoint to match your API implementation
      const response = await api.get('/cars', { params: { category } });
      return response.data;
    } catch (error) {
      console.error(`Error fetching cars for category ${category}:`, error);
      throw error;
    }
  },

  // Get car by ID
  getCarById: async (id) => {
    try {
      const response = await api.get(`/car/${id}`);
      // Expected response now includes features
      // features: { bluetooth: boolean, wifi: boolean, gps: boolean, etc... }
      return response.data;
    } catch (error) {
      console.error(`Error fetching car with id ${id}:`, error);
      throw error;
    }
  },

  // Submit a car rental inquiry
  submitInquiry: async (inquiry) => {
    try {
      const response = await api.post('/request-quote', inquiry);
      return response.data;
    } catch (error) {
      console.error('Error submitting car rental inquiry:', error);
      throw error;
    }
  }
};

export default CarService;