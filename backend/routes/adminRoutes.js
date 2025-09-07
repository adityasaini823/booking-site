import express from "express";
import { 
  getDashboardStats, 
  getAllTrips, 
  getAllBookings, 
  getAllUsers,
  updateBookingStatus,
  deleteBooking,
  createTrip,
  updateTrip,
  deleteTrip,
  getTripData
} from "../controllers/adminController.js";
import { protect, isAdmin } from "../middlewares/authMiddleware.js";

const router = express.Router();

// All admin routes require authentication and admin role
router.use(protect);
router.use(isAdmin);

// Dashboard routes
router.get("/dashboard/stats", protect, isAdmin, getDashboardStats);

// Trip management routes
router.get("/trips", protect, isAdmin, getAllTrips);
router.post("/trips", protect, isAdmin, createTrip);
router.put("/trips/:tripId", protect, isAdmin, updateTrip);
router.delete("/trips/:tripId", protect, isAdmin, deleteTrip);
router.get("/trips/:tripId", protect, isAdmin, getTripData);
// Booking management routes
router.get("/bookings", protect, isAdmin, getAllBookings);
router.put("/bookings/:bookingId/status", protect, isAdmin, updateBookingStatus);
router.delete("/bookings/:bookingId", protect, isAdmin, deleteBooking);

// User management routes
router.get("/users", protect, isAdmin, getAllUsers);

export default router;
