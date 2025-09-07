import Booking from "../models/Booking.js";
import Trip from "../models/Trip.js";

// CREATE BOOKING
export const createBooking = async (req, res) => {
  try {
    // console.log('Create booking request body:', req.body);
    
    const { 
      tripId, 
      passengerDetails, 
      selectedSeats, 
      totalPrice, 
      paymentMethod, 
      paymentDetails,
      bookingDate,
      status 
    } = req.body;
    
    const userId = req.user._id;
    console.log('Trip ID:', tripId);
    console.log('User ID from auth:', userId);
    console.log('Request user object:', req.user);

    // Get trip details
    const trip = await Trip.findById(tripId);
    if (!trip) {
      return res.status(404).json({ 
        success: false, 
        message: "Trip not found" 
      });
    }

    // Check seat availability
    if (trip.availableSeats < selectedSeats.length) {
      return res.status(400).json({ 
        success: false, 
        message: "Not enough seats available" 
      });
    }

    // Create booking
    const booking = new Booking({
      user: userId,
      trip: tripId,
      seats: selectedSeats,
      totalAmount: totalPrice,
      paymentMethod: paymentMethod,
      travelDate: trip.departureDate,
      bookingDate: bookingDate || new Date(),
      bookingStatus: status || 'confirmed',
      paymentStatus: 'paid',
      passengerDetails: passengerDetails,
      paymentDetails: paymentDetails
    });

    await booking.save();

    // Update trip available seats
    trip.availableSeats -= selectedSeats.length;
    await trip.save();

    console.log('Booking created successfully:', booking);

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: booking
    });
  } catch (error) {
    console.error('Booking creation error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};
// GET USER BOOKINGS
export const getUserBookings = async (req, res) => {
  try {
    const userId = req.user._id;
    
    const bookings = await Booking.find({ user: userId })
      .populate('trip', 'from to departureDate departureTime price busNumber operator')
      .sort({ bookingDate: -1 });

    res.json({
      success: true,
      bookings: bookings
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
      .populate('user', 'name email')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      bookings: bookings
    });
  }catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}