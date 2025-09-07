import React, { useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import qrCode from "../assets/qrcode.png";

export default function TicketGenerated() {
  const location = useLocation();
  const navigate = useNavigate();
  const ticketRef = useRef(null);
  
  // Get booking data from navigation state
  const { booking, tripData, passengerDetails } = location.state || {};
  
  // Debug logging
  console.log('TicketGenerated - Location state:', location.state);
  console.log('TicketGenerated - Booking:', booking);
  console.log('TicketGenerated - Trip data:', tripData);
  console.log('TicketGenerated - Passenger details:', passengerDetails);
  
  // Use real data if available, otherwise fallback to demo data
  const bookingData = booking ? {
    from: tripData?.from || "N/A",
    fromCity: tripData?.from || "N/A",
    to: tripData?.to || "N/A", 
    toCity: tripData?.to || "N/A",
    departureTime: tripData?.departureTime || "N/A",
    arrivalTime: tripData?.arrivalTime || "N/A",
    duration: tripData?.departureTime && tripData?.arrivalTime ? 
      calculateDuration(tripData.departureTime, tripData.arrivalTime) : "N/A",
    date: tripData?.departureDate ? new Date(tripData.departureDate).toLocaleDateString() : "N/A",
    seats: booking.selectedSeats || [],
    fare: booking.totalPrice || 0,
    bookingId: booking._id ? `#${booking._id.slice(-8).toUpperCase()}` : "#TXN789456",
    passengerName: passengerDetails?.fullName || "N/A",
    passengerEmail: passengerDetails?.email || "N/A",
    passengerPhone: passengerDetails?.phone || "N/A",
    bookingDate: booking.bookingDate ? new Date(booking.bookingDate).toLocaleDateString() : new Date().toLocaleDateString(),
    status: booking.status || "confirmed"
  } : {
    from: "LAX",
    fromCity: "New York",
    to: "SFO", 
    toCity: "Boston",
    departureTime: "09:30 AM",
    arrivalTime: "12:00 PM",
    duration: "2h 30min",
    date: "October 26, 2024",
    seats: ["E5", "E6"],
    fare: 96.0,
    bookingId: "#TXN789456",
    passengerName: "John Doe",
    passengerEmail: "john@example.com",
    passengerPhone: "+1234567890",
    bookingDate: new Date().toLocaleDateString(),
    status: "confirmed"
  };

  // Function to calculate duration
  function calculateDuration(departureTime, arrivalTime) {
    if (!departureTime || !arrivalTime) return "N/A";
    
    const depTime = new Date(`2000-01-01T${departureTime}`);
    const arrTime = new Date(`2000-01-01T${arrivalTime}`);
    
    if (arrTime < depTime) {
      arrTime.setDate(arrTime.getDate() + 1);
    }
    
    const diffMs = arrTime - depTime;
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    
    return `${diffHours}h ${diffMinutes}min`;
  }

  // Download ticket as PDF
  const downloadTicket = async () => {
    try {
      const element = ticketRef.current;
      if (!element) {
        alert('Ticket not found');
        return;
      }

      // Create canvas from the ticket element
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff'
      });

      // Create PDF
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      // Calculate dimensions to fit the ticket
      const imgWidth = 210; // A4 width in mm
      const pageHeight = 295; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;

      let position = 0;

      // Add image to PDF
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      // Add new page if content is longer than one page
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      // Download the PDF
      const fileName = `ticket-${bookingData.bookingId}-${bookingData.passengerName.replace(/\s+/g, '-')}.pdf`;
      pdf.save(fileName);
      
    } catch (error) {
      console.error('Error downloading ticket:', error);
      alert('Failed to download ticket. Please try again.');
    }
  };

  return (
    <>
    <style>{   `
.booking-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30px 15px;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
}

.booking-status {
  text-align: center;
  margin-bottom: 20px;
}

.success-icon {
  background-color: #eafaf1;
  color: #00c853;
  font-size: 24px;
  border-radius: 50%;
  padding: 10px 15px;
  display: inline-block;
  margin-bottom: 8px;
}

.booking-card {
  background-color: #fff;
  width: 380px;
  border-radius: 12px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  padding-bottom: 20px;
}

.booking-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #176cff;
  color: white;
  padding: 15px 20px;
  border-radius: 12px 12px 0 0;
}

.booking-header h3 {
  margin: 0;
  font-size: 1.1rem;
}

.booking-header p {
  margin: 2px 0 0;
  font-size: 0.85rem;
}

.flight-icon {
  font-size: 22px;
}

.flight-info {
  display: flex;
  justify-content: space-between;
  padding: 18px 20px;
  text-align: center;
  border-bottom: 1px solid #f1f1f1;
}

.location h1 {
  margin: 0;
  font-size: 1.7rem;
}

.location p {
  margin: 3px 0;
  font-size: 0.9rem;
  color: #555;
}

.location span {
  font-size: 0.85rem;
  color: #777;
}

.flight-duration {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 0.85rem;
  color: #666;
}

.plane-icon {
  font-size: 18px;
  margin-bottom: 5px;
}

.details {
  display: flex;
  justify-content: space-between;
  padding: 15px 20px;
  background-color: #f8faff;
  border-radius: 8px;
  margin: 0 15px 15px;
}

.detail-item span {
  font-size: 0.8rem;
  color: #777;
}

.detail-item strong {
  display: block;
  font-size: 0.95rem;
  margin-top: 3px;
}

.fare {
  display: flex;
  justify-content: space-between;
  padding: 12px 20px;
  font-size: 1rem;
}

.fare strong {
  color: #00c853;
  font-size: 1.2rem;
}

.qr-section {
  text-align: center;
  margin-top: 10px;
}

.qr-section img {
  width: 120px;
  height: 120px;
  margin: 10px 0;
}

.qr-section p {
  font-size: 0.85rem;
  color: #777;
}

.button-group {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-top: 15px;
}

.download-btn {
  background-color: #176cff;
  color: white;
  border: none;
  padding: 10px 18px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.95rem;
  transition: background-color 0.2s;
}

.download-btn:hover {
  background-color: #0059db;
}

.view-btn {
  background-color: transparent;
  color: #176cff;
  border: 1.5px solid #176cff;
  padding: 10px 18px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.95rem;
  transition: background-color 0.2s, color 0.2s;
}

.view-btn:hover {
  background-color: #176cff;
  color: white;
}

@media (max-width: 480px) {
  .booking-card {
    width: 95%;
  }
}

`}</style>  
    <div className="booking-container">
      <div className="booking-status">
        <div className="success-icon">✔</div>
        <h2>Booking Confirmed!</h2>
        <p>Your trip is successfully booked. Enjoy your journey!</p>
      </div>

      <div className="booking-card" ref={ticketRef}>
        {/* Header */}
        <div className="booking-header">
          <div>
            <h3>Flight Ticket</h3>
            <p>Booking ID: {bookingData.bookingId}</p>
          </div>
          <div className="flight-icon">✈️</div>
        </div>

        <div className="flight-info">
          <div className="location">
            <h1>{bookingData.from}</h1>
            <p>{bookingData.fromCity}</p>
            <span>{bookingData.departureTime}</span>
          </div>

          <div className="flight-duration">
            <div className="plane-icon">✈</div>
            <span>{bookingData.duration}</span>
          </div>

          <div className="location">
            <h1>{bookingData.to}</h1>
            <p>{bookingData.toCity}</p>
            <span>{bookingData.arrivalTime}</span>
          </div>
        </div>

        <div className="details">
          <div className="detail-item">
            <span>Date</span>
            <strong>{bookingData.date}</strong>
          </div>
          <div className="detail-item">
            <span>Seats</span>
            <strong>{bookingData.seats ? bookingData.seats.join(", ") : "N/A"}</strong>
          </div>
        </div>

        <div className="fare">
          <span>Total Fare Paid</span>
          <strong>${bookingData.totalAmount ? bookingData.totalAmount.toFixed(2) : '0.00'}</strong>
        </div>

        {/* QR Code */}
        <div className="qr code-section">
          <img style={{width: "120px", height: "120px"}} src={  qrCode} alt="QR Code" />
          <p>Scan this QR code at the boarding gate</p>
        </div>

      </div>

      {/* Download Button */}
      <div className="button-group">
        <button className="download-btn" onClick={downloadTicket}>
          📥 Download Ticket
        </button>
        <button className="back-btn" onClick={() => navigate('/')}>
          🏠 Back to Home
        </button>
      </div>
    </div>
    </>
  );
}
