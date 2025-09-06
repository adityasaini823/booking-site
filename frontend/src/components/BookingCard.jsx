import React, { useState, useEffect } from 'react';
import './BookingCard.css';

// SVG Icons as React components
const FlightTakeoffIcon = () => (
  <svg className="icon icon-primary transformIcon" viewBox="0 0 24 24" style={{ transform: 'rotate(90deg)'}}>
    <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
  </svg>
);

const AccessTimeIcon = () => (
  <svg className="icon" viewBox="0 0 24 24">
    <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" />
    <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
  </svg>
);

const EventSeatIcon = () => (
  <svg className="icon" viewBox="0 0 24 24">
    <path d="M4 18v3h3v-3h10v3h3v-6H4z" />
    <path d="M20 10V7c0-1.1-.9-2-2-2H6c-1.1 0-2 .9-2 2v3c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2z" />
  </svg>
);

const CalendarMonthIcon = () => (
  <svg className="icon" viewBox="0 0 24 24">
    <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" />
  </svg>
);

const DirectionsBusIcon = () => (
  <svg className="icon bus-icon" viewBox="0 0 24 24">
    <path d="M4 16c0 .88.39 1.67 1 2.22V20c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h8v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1.78c.61-.55 1-1.34 1-2.22V6c0-3.5-3.58-4-8-4s-8 .5-8 4v10zm3.5 1c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm9 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm1.5-6H6V6h12v5z" />
  </svg>
);

export default function BookingCard() {
  const [upcomingBookings, setUpcomingBookings] = useState([]);
  const [pastBookings, setPastBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Static booking data
  const bookings = [
    {
      id: "SLK79012",
      from: "New York",
      to: "Los Angeles",
      date: "2024-11-15",
      time: "08:30 AM - 01:30 PM",
      seats: "A2",
      status: "upcoming",
    },
    {
      id: "SLK47578",
      from: "Los Angeles",
      to: "San Francisco",
      date: "2024-11-21",
      time: "05:30 PM - 10:30 PM",
      seats: "C2",
      status: "upcoming",
    },
    {
      id: "SLK12345",
      from: "Washington D.C.",
      to: "Philadelphia",
      date: "2024-10-10",
      time: "06:00 AM - 12:30 PM",
      seats: "B3",
      status: "past",
    },
    {
      id: "SLK167654",
      from: "Chicago",
      to: "St. Louis",
      date: "2024-10-02",
      time: "02:00 PM - 10:00 PM",
      seats: "A7, B8",
      status: "past",
    },
    {
      id: "SLK10987",
      from: "Miami",
      to: "Orlando",
      date: "2024-09-18",
      time: "09:00 AM - 12:00 PM",
      seats: "F1",
      status: "past",
    },
  ];

  useEffect(() => {
    // Simulate API call delay
    setTimeout(() => {
      setUpcomingBookings(bookings.filter((b) => b.status === "upcoming"));
      setPastBookings(bookings.filter((b) => b.status === "past"));
      setLoading(false);
    }, 1000);
  }, []);

  const renderBookingCard = (booking, isUpcoming) => (
    <div key={booking.id} className={`booking-card ${isUpcoming ? '' : 'past-booking-card'}`}>
      {/* Header with Booking ID and Icon */}
      <div className="booking-header">
        <div className="booking-id">Booking ID: {booking.id}</div>
        
        <div className="booking-icon">
          {isUpcoming ? <FlightTakeoffIcon /> : <DirectionsBusIcon />}
        </div>
      </div>

      {/* Status Chip */}
      <span className={`chip ${isUpcoming ? 'info' : 'success'}`}>
        {isUpcoming ? 'Upcoming' : 'Completed'}
      </span>

      {/* Route */}
      <div className="booking-detail">
        {booking.from} → {booking.to}
      </div>

      {/* Date */}
      <div className="booking-detail">
        <CalendarMonthIcon /> {booking.date}
      </div>

      {/* Time */}
      <div className="booking-detail">
        <AccessTimeIcon /> {booking.time}
      </div>

      {/* Seats */}
      <div className="booking-detail">
        <EventSeatIcon /> Seats: {booking.seats}
      </div>

      {/* Icon Section */}
      {!isUpcoming ? (
        <div className="bus-section">
          <div className="bus-icon-container">
            <DirectionsBusIcon />
          </div>
        </div>
      ) : (
        <div className="flight-section">
          <div className="bus-icon-container">
            <FlightTakeoffIcon />
          </div>
        </div>
      )}
    </div>
  );

  if (loading) {
    return (
      <div className="booking-container">
        <div className="loading-message">Loading bookings...</div>
      </div>
    );
  }

  return (
    <div className="booking-container">
      <h3 className="section-title">Upcoming Bookings</h3>
      <div className="grid">
        {upcomingBookings.length > 0 ? (
          upcomingBookings.map((booking) => renderBookingCard(booking, true))
        ) : (
          <div className="no-bookings">No upcoming bookings.</div>
        )}
      </div>

      <h3 className="section-title">Past Bookings</h3>
      <div className="grid past-grid">
        {pastBookings.length > 0 ? (
          pastBookings.map((booking) => renderBookingCard(booking, false))
        ) : (
          <div className="no-bookings">No past bookings.</div>
        )}
      </div>
    </div>
  );
}
