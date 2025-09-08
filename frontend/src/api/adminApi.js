import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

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

export const adminApi = {
  getDashboardStats: async () => {
    try {
      const response = await api.get('/admin/dashboard/stats');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch dashboard stats');
    }
  },

  getAllTrips: async () => {
    try {
      const response = await api.get('/admin/trips');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch trips');
    }
  },
  createTrip: async (tripData) => {
    try {
        
      const response = await api.post('/admin/trips', tripData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to create trip');
    }
  },

  getTripById: async (tripId) => {
    try {
      const response = await api.get(`/admin/trips/${tripId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch trip details');
    }
  },

  createTrip: async (tripData) => {
    try {
      const response = await api.post('/admin/trips', tripData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to create trip');
    }
  },

  updateTrip: async (tripId, tripData) => {
    try {
      const response = await api.put(`/admin/trips/${tripId}`, tripData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to update trip');
    }
  },

  deleteTrip: async (tripId) => {
    try {
      const response = await api.delete(`/admin/trips/${tripId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to delete trip');
    }
  },

  getAllBookings: async () => {
    try {
      const response = await api.get('/bookings/admin');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch bookings');
    }
  },

  getBookingById: async (bookingId) => {
    try {
      const response = await api.get(`/admin/bookings/${bookingId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch booking details');
    }
  },

  updateBookingStatus: async (bookingId, status) => {
    try {
      const response = await api.put(`/admin/bookings/${bookingId}/status`, { status });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to update booking status');
    }
  },

  deleteBooking: async (bookingId) => {
    try {
      const response = await api.delete(`/admin/bookings/${bookingId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to delete booking');
    }
  },

  getAllUsers: async () => {
    try {
      const response = await api.get('/admin/users');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch users');
    }
  }
};

export default adminApi;
