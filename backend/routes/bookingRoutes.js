import express from "express";
import { 
  createBooking, 
  getUserBookings, 
  getBookingById, 
  cancelBooking,  
  getAllBookingsForAdmin
} from "../controllers/bookingController.js";
import { protect, isAdmin } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/", createBooking);
router.get("/", getUserBookings);
router.get("/admin", isAdmin, getAllBookingsForAdmin); // Admin route to get all bookings
router.get("/:id", getBookingById);
router.put("/:id/cancel", cancelBooking);

export default router;
