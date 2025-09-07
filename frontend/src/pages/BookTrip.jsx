import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./BookTrip.css";
export default function BooktripData() {
  const [tripData] = useState({
    id: "001", // Add missing ID
    from: "New York (NYC)",
    to: "Boston (BOS)",
    date: "October 26, 2024",
    time: "09:00 AM",
    price: 48,
    image:
      "https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress",
  });
  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const navigate = useNavigate();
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

    navigate(`/confirmbooking/${tripDataId}`, { state: { tripData, selectedSeats } });
    // alert(`Booking confirmed for seats: ${selectedSeats.join(", ")}`);
  };

  return (
    <div className="booking-container">
      {/* tripData Image */}
      {tripData && (
        <div className="tripData-image">
          <img src={tripData.image} height={508} width={735} alt="tripData" />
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
