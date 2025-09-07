import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
});

// Add request interceptor to include auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// User profile API functions
export const userApi = {
  // Get current user profile
  getUserProfile: async () => {
    try {
        const token = localStorage.getItem('token');
        console.log("Token:", token);
      const response = await api.get('/trips/profile/me',{
        headers: { Authorization: `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch user profile');
    }
  },

  // Update user profile
  updateUserProfile: async (profileData) => {
    try {
        const token = localStorage.getItem('token');
        console.log("Token:", token);
      const response = await api.put('/trips/profile/me', profileData,{
        headers: { Authorization: `Bearer ${token}` }
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to update user profile');
    }
  },
  // Get all trips
  getAllTrips: async () => {
    try {
      const response = await api.get('/trips');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch all trips');
    }
  },
    getTripData: async (tripId) => {
      try {
        const response = await api.get(`/trips/${tripId}`);
        return response.data;
      } catch (error) {
        throw new Error(error.response?.data?.message || 'Failed to fetch trip data');
      }
    },

    // Create booking
    createBooking: async (bookingData) => {
      try {
        const response = await api.post('/bookings', bookingData);
        return response.data;
      } catch (error) {
        throw new Error(error.response?.data?.message || 'Failed to create booking');
      }
    },

    // Get user bookings
    getUserBookings: async () => {
      try {
        const response = await api.get('/bookings');
        return response.data;
      } catch (error) {
        throw new Error(error.response?.data?.message || 'Failed to fetch user bookings');
      }
    }
  };

export default userApi;
