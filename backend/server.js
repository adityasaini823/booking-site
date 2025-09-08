import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import { startCronJob } from "./services/cronService.js";

// Import routes
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import adminTripRoutes from "./routes/adminTripRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";

dotenv.config();

const app = express();

// Middlewares
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "*",
    credentials: true,
  })
);
app.use(express.json());

const uploadPath = process.env.UPLOAD_PATH || "uploads/profiles";
app.use("/uploads", express.static("uploads"));

// Connect to database
connectDB();

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/trips", userRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/admin", adminRoutes);
app.use("/admin/trips", adminTripRoutes);


app.get("/api/serverhealth", (req, res) => {
  res.json({ success: true, message: " API is running" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  startCronJob();
});
