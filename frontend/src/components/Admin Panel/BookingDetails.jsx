
import React, { useState, useEffect } from 'react';
import { adminApi } from '../../api/adminApi';

// Loading component
const LoadingSpinner = () => (
  <div style={{ 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    padding: '20px',
    fontSize: '14px',
    color: '#666'
  }}>
    <div style={{ marginRight: '8px' }}>⏳</div>
    Loading bookings...
  </div>
);

// Error component
const ErrorMessage = ({ message, onRetry }) => (
  <div style={{ 
    display: 'flex', 
    flexDirection: 'column',
    justifyContent: 'center', 
    alignItems: 'center', 
    padding: '20px',
    color: '#f44336',
    backgroundColor: '#ffebee',
    borderRadius: '8px',
    margin: '10px 0'
  }}>
    <div style={{ fontSize: '16px', marginBottom: '8px' }}>❌ Error</div>
    <div style={{ marginBottom: '10px', textAlign: 'center' }}>{message}</div>
    {onRetry && (
      <button 
        onClick={onRetry}
        style={{
          padding: '6px 12px',
          backgroundColor: '#f44336',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '12px'
        }}
      >
        Retry
      </button>
    )}
  </div>
);
  
  
  
// BookingDetails Component
export default function BookingDetails() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch bookings data
  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('Fetching bookings from API...');
      const response = await adminApi.getAllBookings();
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 600));
      
      // Mock data - replace with real API call
      const mockBookings = [
        {
          id: "B001",
          user: "Alice Smith",
          userEmail: "alice@example.com",
          tripRoute: "London to Paris",
          date: "2024-07-26",
          seats: "A1, A2",
          status: "confirmed",
          qrVerified: true,
          totalPrice: "$140.00"
        },
        {
          id: "B002",
          user: "Bob Johnson",
          userEmail: "bob@example.com",
          tripRoute: "Rome to Florence",
          date: "2024-07-24",
          seats: "C5",
          status: "pending",
          qrVerified: false,
          totalPrice: "$45.00"
        },
        {
          id: "B003",
          user: "Charlie Brown",
          userEmail: "charlie@example.com",
          tripRoute: "Berlin to Munich",
          date: "2024-07-30",
          seats: "F12, F14, F15",
          status: "confirmed",
          qrVerified: true,
          totalPrice: "$360.00"
        },
        {
          id: "B004",
          user: "Diana Prince",
          userEmail: "diana@example.com",
          tripRoute: "Madrid to Barcelona",
          date: "2024-08-01",
          seats: "B8",
          status: "cancelled",
          qrVerified: false,
          totalPrice: "$85.00"
        }
      ];
      
      setBookings(mockBookings);
    } catch (err) {
      console.error('Error fetching bookings:', err);
      setError(err.message || 'Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);
  const handleEditBooking = async (booking) => {
    try {
      console.log("Edit booking:", booking);
      // In production, you would call: await adminApi.updateBookingStatus(booking.id, newStatus);
      alert(`Booking ${booking.id} updated successfully!`);
    } catch (err) {
      console.error('Error updating booking:', err);
      alert('Failed to update booking. Please try again.');
    }
  };

  const handleDeleteBooking = async (bookingId) => {
    if (window.confirm("Are you sure you want to delete this booking?")) {
      try {
        // In production, you would call: await adminApi.deleteBooking(bookingId);
        setBookings(bookings.filter(booking => booking.id !== bookingId));
        alert(`Booking ${bookingId} deleted successfully!`);
      } catch (err) {
        console.error('Error deleting booking:', err);
        alert('Failed to delete booking. Please try again.');
      }
    }
  };

  const handleStatusUpdate = async (bookingId, newStatus) => {
    try {
      // In production, you would call: await adminApi.updateBookingStatus(bookingId, newStatus);
      setBookings(bookings.map(booking => 
        booking.id === bookingId ? { ...booking, status: newStatus } : booking
      ));
      alert(`Booking ${bookingId} status updated to ${newStatus}!`);
    } catch (err) {
      console.error('Error updating booking status:', err);
      alert('Failed to update booking status. Please try again.');
    }
  };

  // Show loading state
  if (loading) {
    return (
      <div className="section">
        <div className="section-header">
          <h3 className="section-title">Booking Management</h3>
        </div>
        <LoadingSpinner />
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="section">
        <div className="section-header">
          <h3 className="section-title">Booking Management</h3>
        </div>
        <ErrorMessage message={error} onRetry={fetchBookings} />
      </div>
    );
  }
    return (
      <div className="section">
        <div className="section-header">
          <h3 className="section-title">Booking Management</h3>
          <div className="section-actions">
            <button className="btn btn-primary">
              All Bookings
            </button>
            <button className="btn btn-outline">
              Verify QR
            </button>
          </div>
        </div>
        
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>User</th>
                <th>Trip Route</th>
                <th>Date</th>
                <th>Seats</th>
                <th>Total Price</th>
                <th>Status</th>
                <th>QR Verified</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id}>
                  <td>{booking.id}</td>
                  <td>
                    <div>
                      <div style={{ fontWeight: 'bold' }}>{booking.user}</div>
                      <div style={{ fontSize: '12px', color: '#666' }}>{booking.userEmail}</div>
                    </div>
                  </td>
                  <td>{booking.tripRoute}</td>
                  <td>{booking.date}</td>
                  <td>{booking.seats}</td>
                  <td style={{ fontWeight: 'bold', color: '#2196f3' }}>{booking.totalPrice}</td>
                  <td>
                    <span className={`status-badge ${booking.status.toLowerCase()}`}>
                      {booking.status}
                    </span>
                  </td>
                  <td>
                    <div className="qr-status">
                      <span className={`qr-indicator ${booking.qrVerified ? 'verified' : 'unverified'}`}>
                        {booking.qrVerified ? '●' : '●'}
                      </span>
                    </div>
                  </td>
                  <td>
                    <div className="action-buttons">
                      {booking.status === 'pending' && (
                        <button
                          className="action-btn edit"
                          onClick={() => handleStatusUpdate(booking.id, 'confirmed')}
                          title="Confirm Booking"
                          style={{ backgroundColor: '#4caf50', color: 'white' }}
                        >
                          ✓
                        </button>
                      )}
                      {booking.status === 'confirmed' && (
                        <button
                          className="action-btn edit"
                          onClick={() => handleStatusUpdate(booking.id, 'cancelled')}
                          title="Cancel Booking"
                          style={{ backgroundColor: '#ff9800', color: 'white' }}
                        >
                          ✕
                        </button>
                      )}
                      <button
                        className="action-btn edit"
                        onClick={() => handleEditBooking(booking)}
                        title="Edit"
                      >
                        <svg viewBox="0 0 24 24" className="action-icon">
                          <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                        </svg>
                      </button>
                      <button
                        className="action-btn delete"
                        onClick={() => handleDeleteBooking(booking.id)}
                        title="Delete"
                      >
                        <svg viewBox="0 0 24 24" className="action-icon">
                          <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };