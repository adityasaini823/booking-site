import React, { useState, useEffect } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import "./BookTrip.css";
import userApi from "../api/userApi";

export default function BooktripData() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  
  const [tripData, setTripData] = useState({
    id: "",
    from: "",
    to: "",
    date: "",
    time: "",
    price: "",
    image: "",
  });
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTripData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // First check if trip data was passed from navigation state
        if (location.state?.trip) {
          console.log('Using trip data from navigation state:', location.state.trip);
          setTripData(location.state.trip);
          setLoading(false);
          return;
        }
        
        // If no state data, fetch from API
        if (id) {
          console.log('Fetching trip data from API for ID:', id);
          const response = await userApi.getTripData(id);
          
          if (response.success && response.data) {
            setTripData(response.data);
          } else {
            throw new Error('Trip not found');
          }
        } else {
          throw new Error('No trip ID provided');
        }
      } catch (err) {
        console.error('Error fetching trip data:', err);
        setError(err.message || 'Failed to load trip data');
      } finally {
        setLoading(false);
      }
    };
    
    fetchTripData();
  }, [id, location.state]);
  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  // Simulated API fetch
  useEffect(() => {
    const seatList = [];
    const rows = ["A", "B", "C", "D", "E", "F", "P"];
    for (let r of rows) {
      for (let i = 1; i <= 6; i++) {
        seatList.push({ id: `${r}${i}`, booked: Math.random() < 0.25 }); // Randomly booked
      }
    }
    setSeats(seatList);
  }, []);

  const handleSeatClick = (seatId) => {
    const seat = seats.find((s) => s.id === seatId);

    // Prevent selecting booked seats
    if (seat.booked) return;

    // Toggle selection
    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((id) => id !== seatId)
        : [...prev, seatId]
    );
  };

  const handleConfirmBooking = (tripDataId) => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }

    // Calculate total price
    const totalPrice = selectedSeats.length * tripData.price;

    // Prepare booking data
    const bookingData = {
      tripId: tripDataId,
      tripData: tripData,
      selectedSeats: selectedSeats,
      totalPrice: totalPrice,
      seatCount: selectedSeats.length
    };

    navigate(`/confirmbooking`, { state: bookingData });
  };

  // Show loading state
  if (loading) {
    return (
      <div className="booking-container">
        <div style={{ textAlign: 'center', padding: '50px' }}>
          <h2>Loading trip details...</h2>
          <p>Please wait while we fetch the trip information.</p>
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="booking-container">
        <div style={{ textAlign: 'center', padding: '50px' }}>
          <h2 style={{ color: '#c62828' }}>Error Loading Trip</h2>
          <p style={{ color: '#666' }}>{error}</p>
          <button 
            onClick={() => navigate('/')} 
            style={{ 
              padding: '10px 20px', 
              backgroundColor: '#2196f3', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-container">
      {/* tripData Image */}
      {tripData && (
        <div className="tripData-image" style={{display: "flex", justifyContent: "center", alignItems: "center"}}>
          <img src={tripData.image ||"https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress"} height={508} width={735} alt="tripData" />
        </div>
      )}

      {/* tripData Details */}
      {tripData && (
        <div className="tripData-details">
          <div className="detail-row">
            <div>
              <label>From</label>
              <p>{tripData.from}</p>
            </div>
            <div>
              <label>To</label>
              <p>{tripData.to}</p>
            </div>
          </div>

          <div className="detail-row">
            <div>
              <label>Date</label>
              <p>{tripData.date}</p>
            </div>
            <div>
              <label>Time</label>
              <p>{tripData.time}</p>
            </div>
          </div>

          <div className="tripData-price">
            Fare per seat: <span>${tripData.price}.00</span>
          </div>
        </div>
      )}

      {/* Seat Selection */}
      <div className="seat-section">
        <h3>Select Your Seat</h3>
        <div className="seats-grid">
          {seats.map((seat) => (
            <div
              key={seat.id}
              className={`seat 
                ${seat.booked ? "booked" : ""}
                ${selectedSeats.includes(seat.id) ? "selected" : ""}`}
              onClick={() => handleSeatClick(seat.id)}
            >
              {seat.id}
            </div>
          ))}
        </div>

        {/* Seat Legends */}
        <div className="seat-legend">
          <span className="legend available"></span> Available
          <span className="legend booked"></span> Booked
          <span className="legend selected"></span> Selected
        </div>
      </div>

      {/* Selected Seats */}
      {selectedSeats.length > 0 && (
        <div className="selected-seats">
          <h4>Selected Seats</h4>
          <p>{selectedSeats.join(", ")}</p>
        </div>
      )}

      {/* Confirm Button */}
      <div className="confirm-btn-container">
        <button onClick={() =>  handleConfirmBooking(tripData?.id)} className="confirm-btn">
          Confirm Booking
        </button>
      </div>
    </div>
  );
}
