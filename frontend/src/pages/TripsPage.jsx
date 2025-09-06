import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import '../styles/trips.css';

export default function TripsPage() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTrips = async () => {
    try {
      const { data } = await api.get("/trips");
      setTrips(data.trips);
    } catch (error) {
      console.error('Error fetching trips:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrips();
  }, []);

  if (loading) {
    return (
      <div className="trips-page">
        <div className="loading">Loading trips...</div>
      </div>
    );
  }

  return (
    <div className="trips-page">
      <div className="page-header">
        <h1>Available Trips</h1>
        <Link to="/" className="btn btn-secondary">
          Back to Home
        </Link>
      </div>

      <div className="trips-grid">
        {trips.length === 0 ? (
          <div className="no-trips">
            <p>No trips available at the moment.</p>
            <Link to="/admin" className="btn btn-primary">
              Add New Trip
            </Link>
          </div>
        ) : (
          trips.map((trip) => (
            <div key={trip._id} className="trip-card">
              <div className="trip-header">
                <h3>{trip.destination}</h3>
                <span className="trip-duration">{trip.duration} days</span>
              </div>
              <div className="trip-details">
                <p><strong>Start Date:</strong> {new Date(trip.startDate).toLocaleDateString()}</p>
                <p><strong>End Date:</strong> {new Date(trip.endDate).toLocaleDateString()}</p>
                <p><strong>Price:</strong> ${trip.price}</p>
                {trip.description && (
                  <p className="trip-description">{trip.description}</p>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
