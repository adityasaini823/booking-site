import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Async thunks for API calls
export const fetchTrips = createAsyncThunk(
  'trips/fetchTrips',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/trips`);
      return response.data.trips;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch trips');
    }
  }
);

export const fetchTripById = createAsyncThunk(
  'trips/fetchTripById',
  async (tripId, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/trips/${tripId}`);
      return response.data.trip;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch trip');
    }
  }
);

export const createTrip = createAsyncThunk(
  'trips/createTrip',
  async (tripData, { rejectWithValue, getState }) => {
    try {
      const token = getState().auth.token;
      const response = await axios.post(`${API_URL}/admin/trips`, tripData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      return response.data.trip;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create trip');
    }
  }
);

export const updateTrip = createAsyncThunk(
  'trips/updateTrip',
  async ({ tripId, tripData }, { rejectWithValue, getState }) => {
    try {
      const token = getState().auth.token;
      const response = await axios.put(`${API_URL}/admin/trips/${tripId}`, tripData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      return response.data.trip;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update trip');
    }
  }
);

export const deleteTrip = createAsyncThunk(
  'trips/deleteTrip',
  async (tripId, { rejectWithValue, getState }) => {
    try {
      const token = getState().auth.token;
      await axios.delete(`${API_URL}/admin/trips/${tripId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      return tripId;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete trip');
    }
  }
);

const initialState = {
  trips: [],
  currentTrip: null,
  loading: false,
  error: null,
};

const tripsSlice = createSlice({
  name: 'trips',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearCurrentTrip: (state) => {
      state.currentTrip = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Trips
      .addCase(fetchTrips.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTrips.fulfilled, (state, action) => {
        state.loading = false;
        state.trips = action.payload;
        state.error = null;
      })
      .addCase(fetchTrips.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch Trip by ID
      .addCase(fetchTripById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTripById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentTrip = action.payload;
        state.error = null;
      })
      .addCase(fetchTripById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Create Trip
      .addCase(createTrip.fulfilled, (state, action) => {
        state.trips.push(action.payload);
      })
      // Update Trip
      .addCase(updateTrip.fulfilled, (state, action) => {
        const index = state.trips.findIndex(trip => trip._id === action.payload._id);
        if (index !== -1) {
          state.trips[index] = action.payload;
        }
        if (state.currentTrip && state.currentTrip._id === action.payload._id) {
          state.currentTrip = action.payload;
        }
      })
      // Delete Trip
      .addCase(deleteTrip.fulfilled, (state, action) => {
        state.trips = state.trips.filter(trip => trip._id !== action.payload);
      });
  },
});

export const { clearError, clearCurrentTrip } = tripsSlice.actions;
export default tripsSlice.reducer;
