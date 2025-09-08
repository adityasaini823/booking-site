import express from "express";
import { getAllTrips, getTripById } from "../controllers/tripController.js";
import { getUserProfile, updateUserProfile, uploadProfilePicture } from "../controllers/userController.js";
import { protect } from "../middlewares/authMiddleware.js";
import upload from "../config/multer.js";

const router = express.Router();


router.get("/", getAllTrips);
router.get("/available", protect, getAllTrips);          
router.get("/:id", getTripById);

router.get("/profile/me", protect, getUserProfile);
router.put("/profile/me", protect, updateUserProfile);
router.post("/profile/upload-avatar", protect, upload.single('avatar'), uploadProfilePicture);

export default router;
