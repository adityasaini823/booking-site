import express from "express";
import { 
  createTrip, 
  updateTrip, 
  deleteTrip, 
  getTripsForAdmin,
} from "../controllers/tripController.js";
import { protect, isAdmin } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", protect, isAdmin, createTrip);
router.get("/", protect, isAdmin, getTripsForAdmin);
router.put("/:id", protect, isAdmin, updateTrip);
router.delete("/:id", protect, isAdmin, deleteTrip);

export default router;
