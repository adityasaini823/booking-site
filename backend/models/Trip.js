import mongoose from "mongoose";

const tripSchema = new mongoose.Schema({
  from: { 
    type: String, 
    required: true,
    trim: true
  },
  to: { 
    type: String, 
    required: true,
    trim: true
  },
  departureDate: { 
    type: Date, 
    required: true 
  },
  departureTime: {
    type: String,
    required: true
  },
  arrivalDate: { 
    type: Date, 
    required: true 
  },
  arrivalTime: {
    type: String,
    required: true
  },
  totalSeats: { 
    type: Number, 
    required: true,
    min: 1
  },
  availableSeats: { 
    type: Number, 
    required: true,
    min: 0
  },
  price: { 
    type: Number, 
    required: true,
    min: 0
  },
  description: { 
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ["active", "inactive", "cancelled", "expired"],
    default: "active"
  },
  busNumber: {
    type: String,
    required: true,
    trim: true
  },
  operator: {
    type: String,
    required: true,
    trim: true
  }
}, {
  timestamps: true
});

export default mongoose.model("Trip", tripSchema);
