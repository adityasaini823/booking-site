import express from "express";
import { getAllTrips, getTripById } from "../controllers/tripController.js";
import { getUserProfile, updateUserProfile } from "../controllers/userController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();


router.get("/", getAllTrips);          
router.get("/:id", getTripById);

router.get("/profile/me", protect, getUserProfile);
router.put("/profile/me", protect, updateUserProfile);

export default router;
