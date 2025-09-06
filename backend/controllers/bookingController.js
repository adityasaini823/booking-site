import Booking from "../models/Booking.js";
import Trip from "../models/Trip.js";

// CREATE BOOKING
export const createBooking = async (req, res) => {
  try {
    const { tripId, seats, paymentMethod } = req.body;
    const userId = req.user.userId;

    // Get trip details
    const trip = await Trip.findById(tripId);
    if (!trip) {
      return res.status(404).json({ 
        success: false, 
        message: "Trip not found" 
      });
    }

    // Check seat availability
    if (trip.availableSeats < seats.length) {
      return res.status(400).json({ 
        success: false, 
        message: "Not enough seats available" 
      });
    }

    // Calculate total amount
    const totalAmount = trip.price * seats.length;

    // Create booking
    const booking = new Booking({
      user: userId,
      trip: tripId,
      seats,
      totalAmount,
      paymentMethod,
      travelDate: trip.departureDate
    });

    await booking.save();

    // Update trip available seats
    trip.availableSeats -= seats.length;
    await trip.save();

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      booking
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
// GET USER BOOKINGS
export const getUserBookings = async (req, res) => {
  try {
    const userId = req.user.userId;
    
    const bookings = await Booking.find({ user: userId })
      .populate('trip', 'from to departureDate departureTime price busNumber operator')
      .sort({ bookingDate: -1 });

    res.json({
      success: true,
      bookings
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
// GET SINGLE BOOKING
export const getBookingById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    const booking = await Booking.findOne({ _id: id, user: userId })
      .populate('trip', 'from to departureDate departureTime price busNumber operator');

    if (!booking) {
      return res.status(404).json({ 
        success: false, 
        message: "Booking not found" 
      });
    }

    res.json({
      success: true,
      booking
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
// CANCEL BOOKING
export const cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    const booking = await Booking.findOne({ _id: id, user: userId })
      .populate('trip');

    if (!booking) {
      return res.status(404).json({ 
        success: false, 
        message: "Booking not found" 
      });
    }

    if (booking.bookingStatus === 'cancelled') {
      return res.status(400).json({ 
        success: false, 
        message: "Booking is already cancelled" 
      });
    }

    // Update booking status
    booking.bookingStatus = 'cancelled';
    booking.paymentStatus = 'refunded';
    await booking.save();

    // Update trip available seats
    const trip = booking.trip;
    trip.availableSeats += booking.seats.length;
    await trip.save();

    res.json({
      success: true,
      message: "Booking cancelled successfully"
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


//Admin booking management
export const getAllBookingsForAdmin = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('trip', 'from to departureDate departureTime price busNumber operator')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      bookings
    });
  }catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}