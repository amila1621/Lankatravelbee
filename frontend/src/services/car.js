// src/services/car.js
import api from './api';

export const CarService = {
  // Get all cars
  getAllCars: async () => {
    try {
      const response = await api.get('/cars');
      return response.data;
    } catch (error) {
      console.error('Error fetching cars:', error);
      throw error;
    }
  },

  // Get cars by category
  getCarsByCategory: async (category) => {
    try {
      const response = await api.get(`/cars/category/${category}`);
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