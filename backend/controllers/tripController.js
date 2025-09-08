import Trip from "../models/Trip.js";
import Booking from "../models/Booking.js";

export const getAllTrips = async (req, res) => {
  try {
    const userId = req.user?.id;

    let tripQuery = { status: "active" };

    if (userId) {
      const userBookings = await Booking.find({
        user: userId,
        bookingStatus: { $in: ["confirmed", "completed"] },
      }).select("trip");

      const bookedTripIds = userBookings.map((booking) => booking.trip);

      if (bookedTripIds.length > 0) {
        tripQuery._id = { $nin: bookedTripIds };
      }
    }

    const trips = await Trip.find(tripQuery).sort({ departureDate: 1 });
    res.json({ success: true, data: trips });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getTripById = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip) {
      return res
        .status(404)
        .json({ success: false, message: "Trip not found" });
    }
    res.json({ success: true, data: trip });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const createTrip = async (req, res) => {
  try {
    const newTrip = new Trip(req.body);
    await newTrip.save();
    res.status(201).json({ success: true, trip: newTrip });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const updateTrip = async (req, res) => {
  try {
    const updatedTrip = await Trip.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedTrip) {
      return res
        .status(404)
        .json({ success: false, message: "Trip not found" });
    }

    res.json({ success: true, trip: updatedTrip });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const deleteTrip = async (req, res) => {
  try {
    const deletedTrip = await Trip.findByIdAndDelete(req.params.id);

    if (!deletedTrip) {
      return res
        .status(404)
        .json({ success: false, message: "Trip not found" });
    }

    res.json({ success: true, message: "Trip deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getTripsForAdmin = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, destination } = req.query;

    let query = {};
    if (status) query.status = status;
    if (destination) query.destination = new RegExp(destination, "i");

    const trips = await Trip.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await Trip.countDocuments(query);

    res.json({
      success: true,
      trips,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalTrips: total,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
