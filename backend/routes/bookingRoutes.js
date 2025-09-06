import express from "express";
import { 
  createBooking, 
  getUserBookings, 
  getBookingById, 
  cancelBooking 
} from "../controllers/bookingController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// All booking routes require authentication
router.use(protect);

router.post("/", createBooking);
router.get("/", getUserBookings);
router.get("/:id", getBookingById);
router.put("/:id/cancel", cancelBooking);

export default router;
