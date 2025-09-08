import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL;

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
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const userApi = {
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

  uploadProfilePicture: async (file) => {
    try {
      const token = localStorage.getItem('token');
      const formData = new FormData();
      formData.append('avatar', file);
      
      const response = await api.post('/trips/profile/upload-avatar', formData, {
        headers: { 
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to upload profile picture');
    }
  },
  getAllTrips: async () => {
    try {
      const token = localStorage.getItem('token');
      const endpoint = token ? '/trips/available' : '/trips';
      const response = await api.get(endpoint);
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

    createBooking: async (bookingData) => {
      try {
        const response = await api.post('/bookings', bookingData);
        return response.data;
      } catch (error) {
        throw new Error(error.response?.data?.message || 'Failed to create booking');
      }
    },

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
