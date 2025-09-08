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
app.use(cors(
  {
    origin: "*",
    credentials: true,
  }
));
app.use(express.json());

// Connect to database
connectDB();

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/trips", userRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/admin", adminRoutes);
app.use("/admin/trips", adminTripRoutes);

// Health check route
app.get("/api/serverhealth", (req, res) => {
  res.json({ success: true, message: "HRMS API is running" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`HRMS Server running on port ${PORT}`);
  startCronJob();
});
