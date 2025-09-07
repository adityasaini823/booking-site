import Trip from "../models/Trip.js";
import Booking from "../models/Booking.js";
import User from "../models/User.js";

// Get dashboard statistics
export const getDashboardStats = async (req, res) => {
  try {
    const totalTrips = await Trip.countDocuments();
    const totalBookings = await Booking.countDocuments();
    const upcomingTrips = await Trip.countDocuments({
      departureDate: { $gte: new Date() }
    });

    res.json({
      success: true,
      data: {
        totalTrips,
        totalBookings,
        upcomingDepartures: upcomingTrips
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get all trips for admin
export const getAllTrips = async (req, res) => {
  try {
    const trips = await Trip.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      data: trips
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
export const createTrip = async (req, res) => {
  try {
    const {
      from,
      to,
      departureDate,
      departureTime,
      arrivalDate,
      arrivalTime,
      price,
      totalSeats,
      busNumber,
      operator,
      description
    } = req.body;

    // Validation for required fields
    const errors = [];

    if (!from || from.trim().length < 2) {
      errors.push('From (departure city) is required and must be at least 2 characters');
    }
    if (!to || to.trim().length < 2) {
      errors.push('To (destination city) is required and must be at least 2 characters');
    }
    if (!departureDate) {
      errors.push('Departure date is required');
    }
    if (!departureTime) {
      errors.push('Departure time is required');
    }
    if (!arrivalDate) {
      errors.push('Arrival date is required');
    }
    if (!arrivalTime) {
      errors.push('Arrival time is required');
    }
    if (!price || isNaN(price) || price <= 0) {
      errors.push('Price is required and must be a positive number');
    }
    if (!totalSeats || isNaN(totalSeats) || totalSeats < 1 || totalSeats > 100) {
      errors.push('Total seats is required and must be between 1 and 100');
    }
    if (!busNumber || busNumber.trim().length < 2) {
      errors.push('Bus number is required and must be at least 2 characters');
    }
    if (!operator || operator.trim().length < 2) {
      errors.push('Operator is required and must be at least 2 characters');
    }

    // Date validation
    if (departureDate && arrivalDate) {
      const departure = new Date(departureDate);
      const arrival = new Date(arrivalDate);
      
      if (arrival < departure) {
        errors.push('Arrival date cannot be before departure date');
      }
    }

    // Time validation for same day trips
    if (departureDate && arrivalDate && 
        departureDate === arrivalDate && 
        departureTime && arrivalTime) {
      if (arrivalTime <= departureTime) {
        errors.push('Arrival time must be after departure time for same day trips');
      }
    }

    // Check for duplicate bus number on same date
    if (busNumber && departureDate) {
      const existingTrip = await Trip.findOne({
        busNumber: busNumber.trim(),
        departureDate: new Date(departureDate)
      });
      
      if (existingTrip) {
        errors.push('Bus number is already assigned to another trip on the same date');
      }
    }

    // If there are validation errors, return them
    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors
      });
    }

    // Create trip data object
    const tripData = {
      from: from.trim(),
      to: to.trim(),
      departureDate: new Date(departureDate),
      departureTime: departureTime.trim(),
      arrivalDate: new Date(arrivalDate),
      arrivalTime: arrivalTime.trim(),
      price: parseFloat(price),
      totalSeats: parseInt(totalSeats),
      availableSeats: parseInt(totalSeats), // Initially all seats are available
      busNumber: busNumber.trim(),
      operator: operator.trim(),
      description: description ? description.trim() : '',
      status: 'active'
    };

    const trip = await Trip.create(tripData);
    
    res.status(201).json({
      success: true,
      message: 'Trip created successfully',
      data: trip
    });
  } catch (error) {
    console.error('Error creating trip:', error);
    
    // Handle Mongoose validation errors
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validationErrors
      });
    }
    
    // Handle duplicate key errors
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Trip with this bus number and date already exists'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Failed to create trip',
      error: error.message
    });
  }
};
export const updateTrip = async (req, res) => {
  try {
    const { tripId } = req.params;
    const updateData = req.body;

    // Check if trip exists
    const existingTrip = await Trip.findById(tripId);
    if (!existingTrip) {
      return res.status(404).json({
        success: false,
        message: 'Trip not found'
      });
    }

    // Validation for fields that are being updated
    const errors = [];

    if (updateData.from !== undefined) {
      if (!updateData.from || updateData.from.trim().length < 2) {
        errors.push('From (departure city) must be at least 2 characters');
      }
    }
    if (updateData.to !== undefined) {
      if (!updateData.to || updateData.to.trim().length < 2) {
        errors.push('To (destination city) must be at least 2 characters');
      }
    }
    if (updateData.price !== undefined) {
      if (isNaN(updateData.price) || updateData.price <= 0) {
        errors.push('Price must be a positive number');
      }
    }
    if (updateData.totalSeats !== undefined) {
      if (isNaN(updateData.totalSeats) || updateData.totalSeats < 1 || updateData.totalSeats > 100) {
        errors.push('Total seats must be between 1 and 100');
      }
    }
    if (updateData.busNumber !== undefined) {
      if (!updateData.busNumber || updateData.busNumber.trim().length < 2) {
        errors.push('Bus number must be at least 2 characters');
      }
    }
    if (updateData.operator !== undefined) {
      if (!updateData.operator || updateData.operator.trim().length < 2) {
        errors.push('Operator must be at least 2 characters');
      }
    }

    // Date validation
    if (updateData.departureDate && updateData.arrivalDate) {
      const departure = new Date(updateData.departureDate);
      const arrival = new Date(updateData.arrivalDate);
      
      if (arrival < departure) {
        errors.push('Arrival date cannot be before departure date');
      }
    }

    // Time validation for same day trips
    if (updateData.departureDate && updateData.arrivalDate && 
        updateData.departureDate === updateData.arrivalDate && 
        updateData.departureTime && updateData.arrivalTime) {
      if (updateData.arrivalTime <= updateData.departureTime) {
        errors.push('Arrival time must be after departure time for same day trips');
      }
    }

    // Check for duplicate bus number on same date (excluding current trip)
    if (updateData.busNumber && updateData.departureDate) {
      const duplicateTrip = await Trip.findOne({
        _id: { $ne: tripId },
        busNumber: updateData.busNumber.trim(),
        departureDate: new Date(updateData.departureDate)
      });
      
      if (duplicateTrip) {
        errors.push('Bus number is already assigned to another trip on the same date');
      }
    }

    // If there are validation errors, return them
    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors
      });
    }

    // Prepare update data with proper formatting
    const formattedUpdateData = {};
    
    console.log('Update data received:', updateData);
    console.log('Existing trip:', existingTrip);
    
    if (updateData.from !== undefined) formattedUpdateData.from = updateData.from.trim();
    if (updateData.to !== undefined) formattedUpdateData.to = updateData.to.trim();
    if (updateData.departureDate !== undefined) formattedUpdateData.departureDate = new Date(updateData.departureDate);
    if (updateData.departureTime !== undefined) formattedUpdateData.departureTime = updateData.departureTime.trim();
    if (updateData.arrivalDate !== undefined) formattedUpdateData.arrivalDate = new Date(updateData.arrivalDate);
    if (updateData.arrivalTime !== undefined) formattedUpdateData.arrivalTime = updateData.arrivalTime.trim();
    if (updateData.price !== undefined) formattedUpdateData.price = parseFloat(updateData.price);
    if (updateData.totalSeats !== undefined) {
      const newTotalSeats = parseInt(updateData.totalSeats);
      formattedUpdateData.totalSeats = newTotalSeats;
      
      console.log('Total seats calculation:', {
        newTotalSeats,
        existingTotalSeats: existingTrip.totalSeats,
        existingAvailableSeats: existingTrip.availableSeats
      });
      
      // Update available seats if total seats changed
      const currentBookedSeats = existingTrip.totalSeats - existingTrip.availableSeats;
      const newAvailableSeats = Math.max(0, newTotalSeats - currentBookedSeats);
      
      console.log('Available seats calculation:', {
        currentBookedSeats,
        newAvailableSeats,
        isValid: !isNaN(newAvailableSeats) && newAvailableSeats >= 0
      });
      
      // Ensure availableSeats is a valid number
      if (!isNaN(newAvailableSeats) && newAvailableSeats >= 0) {
        formattedUpdateData.availableSeats = newAvailableSeats;
      } else {
        // Fallback: set available seats equal to total seats
        console.log('Using fallback: setting availableSeats to totalSeats');
        formattedUpdateData.availableSeats = newTotalSeats;
      }
    }
    if (updateData.busNumber !== undefined) formattedUpdateData.busNumber = updateData.busNumber.trim();
    if (updateData.operator !== undefined) formattedUpdateData.operator = updateData.operator.trim();
    if (updateData.description !== undefined) formattedUpdateData.description = updateData.description.trim();
    if (updateData.status !== undefined) formattedUpdateData.status = updateData.status;

    console.log('Final formatted update data:', formattedUpdateData);

    const trip = await Trip.findByIdAndUpdate(tripId, formattedUpdateData, { new: true });
    
    res.json({
      success: true,
      message: 'Trip updated successfully',
      data: trip
    });
  } catch (error) {
    console.error('Error updating trip:', error);
    
    // Handle Mongoose validation errors
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validationErrors
      });
    }
    
    // Handle duplicate key errors
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Trip with this bus number and date already exists'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Failed to update trip',
      error: error.message
    });
  }
};
export const deleteTrip = async (req, res) => {
  try {
    const { tripId } = req.params;

    // Check if trip exists
    const existingTrip = await Trip.findById(tripId);
    if (!existingTrip) {
      return res.status(404).json({
        success: false,
        message: 'Trip not found'
      });
    }

    // Check if trip has any bookings
    const hasBookings = await Booking.findOne({ trip: tripId });
    
    if (hasBookings) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete trip with existing bookings. Please cancel all bookings first.'
      });
    }

    await Trip.findByIdAndDelete(tripId);
    
    res.json({
      success: true,
      message: 'Trip deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting trip:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete trip',
      error: error.message
    });
  }
};
export const getTripData = async (req, res) => {
  try {
    const { tripId } = req.params;
    const trip = await Trip.findById(tripId);
    res.json({ success: true, data: trip });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
// Get all bookings for admin
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('user', 'name email')
      .populate('trip', 'route departureTime arrivalTime price')
      .sort({ createdAt: -1 });
    
    res.json({
      success: true,
      data: bookings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get all users for admin
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json({
      success: true,
      data: users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update booking status
export const updateBookingStatus = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const { status } = req.body;

    const booking = await Booking.findByIdAndUpdate(
      bookingId,
      { status },
      { new: true }
    ).populate('user', 'name email').populate('trip', 'route');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    res.json({
      success: true,
      message: 'Booking status updated successfully',
      data: booking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Delete booking
export const deleteBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;

    const booking = await Booking.findByIdAndDelete(bookingId);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    res.json({
      success: true,
      message: 'Booking deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
