import express from "express";
import { 
  createTrip, 
  updateTrip, 
  deleteTrip, 
  getTripsForAdmin,
  // getAllBookingsForAdmin
} from "../controllers/tripController.js";
import { protect, isAdmin } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Trip management routes (Admin only)
router.post("/", protect, isAdmin, createTrip);
router.get("/", protect, isAdmin, getTripsForAdmin);
router.put("/:id", protect, isAdmin, updateTrip);
router.delete("/:id", protect, isAdmin, deleteTrip);

//booking management routes (Admin only)
// router.post("/", protect, isAdmin, createBooking); 
// router.get("/", protect, isAdmin, getAllBookingsForAdmin);
// router.put("/:id", protect, isAdmin, updateBooking);
// router.delete("/:id", protect, isAdmin, deleteBooking);

export default router;
