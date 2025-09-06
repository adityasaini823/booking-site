import express from "express";
import { getAllTrips, getTripById } from "../controllers/tripController.js";
import { getUserProfile, updateUserProfile } from "../controllers/userController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Public routes (no authentication required)
router.get("/", getAllTrips);           // Browse all trips
router.get("/:id", getTripById);        // Get single trip details

// Protected user routes
router.get("/profile/me", protect, getUserProfile);
router.put("/profile/me", protect, updateUserProfile);

export default router;
