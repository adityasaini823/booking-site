import cron from 'node-cron';
import Trip from '../models/Trip.js';
import Booking from '../models/Booking.js';

// Function to check and update expired trips and bookings
const updateExpiredTripsAndBookings = async () => {
  try {
    
    const now = new Date();
    
    const currentDateTime = new Date();
    const currentDateStr = currentDateTime.toISOString().split('T')[0];
    const currentTimeStr = currentDateTime.toTimeString().slice(0, 5); 
    
    
    
    const allActiveTrips = await Trip.find({ status: 'active' });
    
    const expiredTrips = [];
    
    for (const trip of allActiveTrips) {
      const tripDateStr = trip.departureDate.toISOString().split('T')[0];
      const tripTimeStr = trip.departureTime;
      
      console.log(`Checking trip ${trip._id}: ${tripDateStr} ${tripTimeStr}`);
      
      const isExpired = 
        tripDateStr < currentDateStr || 
        (tripDateStr === currentDateStr && tripTimeStr < currentTimeStr); 
      
      if (isExpired) {
        expiredTrips.push(trip);
      } else {
        console.log(`  -> Trip ${trip._id} is still active`);
      }
    }


    if (expiredTrips.length > 0) {
      const tripIds = expiredTrips.map(trip => trip._id);
      
      // Update trip status to expired
      await Trip.updateMany(
        { _id: { $in: tripIds } },
        { status: 'expired' }
      );

      // Update all bookings for these trips to completed
      const updatedBookings = await Booking.updateMany(
        { 
          trip: { $in: tripIds },
          bookingStatus: { $ne: 'cancelled' } 
        },
        { 
          bookingStatus: 'completed',
          paymentStatus: 'paid' 
        }
      );
      
    } else {
      console.log(' No expired trips found');
    }

  } catch (error) {
    console.error('❌ Error in cron job:', error);
  }
};

export const startCronJob = () => {
  
  // Run every 30 seconds
  cron.schedule('*/30 * * * * *', () => {
    updateExpiredTripsAndBookings();
  });

  updateExpiredTripsAndBookings();
  
};

export default {
  startCronJob,
};
