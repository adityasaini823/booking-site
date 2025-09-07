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
    Loading trips...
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

// AllTrips Component
export default function AllTrips() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingTrip, setEditingTrip] = useState(null);
  const [newTrip, setNewTrip] = useState({
    from: '',
    to: '',
    departureDate: '',
    departureTime: '',
    arrivalDate: '',
    arrivalTime: '',
    price: '',
    totalSeats: '',
    busNumber: '',
    operator: '',
    description: ''
  });

  // Fetch trips data
  const fetchTrips = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('Fetching trips from API...');
      const response = await adminApi.getAllTrips();
      
      console.log('Raw API response:', response);
      
      if (response.success && response.data) {
        const transformedTrips = response.data.map(trip => ({
          id: trip._id || trip.id,
          route: `${trip.from} to ${trip.to}`,
          from: trip.from,
          to: trip.to,
          departure: trip.departureTime || trip.departure,
          departureDate: trip.departureDate,
          departureTime: trip.departureTime,
          arrival: trip.arrivalTime || trip.arrival,
          arrivalDate: trip.arrivalDate,
          arrivalTime: trip.arrivalTime,
          price: `$${trip.price || '0.00'}`,
          busNumber: trip.busNumber || 'N/A',
          operator: trip.operator || 'N/A',
          totalSeats: trip.totalSeats || trip.seats || 50,
          availableSeats: trip.availableSeats || (trip.totalSeats - (trip.bookedSeats || 0)),
          status: trip.status || 'active',
          description: trip.description || ''
        }));
        
        setTrips(transformedTrips);
      } else {
        throw new Error('Invalid response format from server');
      }
    } catch (err) {
      console.error('Error fetching trips:', err);
      setError(err.message || 'Failed to load trips');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrips();
  }, []);
  const handleEditTrip = async (trip) => {
    try {
      console.log("Edit trip=", trip);
      setEditingTrip(trip);
      
      const fromCity = trip.from || (trip.route ? trip.route.split(' to ')[0] : '');
      const toCity = trip.to || (trip.route ? trip.route.split(' to ')[1] : '');
      const priceValue = trip.price ? trip.price.toString().replace('$', '') : '';
      
      const formatDateForInput = (dateString) => {
        if (!dateString) return '';
        try {
          const date = new Date(dateString);
          if (isNaN(date.getTime())) return '';
          const year = date.getFullYear();
          const month = String(date.getMonth() + 1).padStart(2, '0');
          const day = String(date.getDate()).padStart(2, '0');
          
          return `${year}-${month}-${day}`;
        } catch (error) {
          console.error('Error formatting date:', error);
          return '';
        }
      };
      const formattedDepartureDate = formatDateForInput(trip.departureDate);
      const formattedArrivalDate = formatDateForInput(trip.arrivalDate);

      
      const formData = {
        from: fromCity,
        to: toCity,
        departureDate: formattedDepartureDate,
        departureTime: trip.departureTime || trip.departure || '',
        arrivalDate: formattedArrivalDate,
        arrivalTime: trip.arrivalTime || trip.arrival || '',
        price: priceValue,
        totalSeats: trip.totalSeats || '',
        busNumber: trip.busNumber || '',
        operator: trip.operator || '',
        description: trip.description || ''
      };
      setNewTrip(formData);
      setShowEditModal(true);
    } catch (err) {
      console.error('Error opening edit modal:', err);
      alert('Failed to open edit form. Please try again.');
    }
  };

  const handleDeleteTrip = async (tripId) => {
    if (window.confirm("Are you sure you want to delete this trip?")) {
      try {
        const response = await adminApi.deleteTrip(tripId);
        
        if (response.success) {
          setTrips(trips.filter(trip => trip.id !== tripId));
          alert(`Trip ${tripId} deleted successfully!`);
        }
      } catch (err) {
        console.error('Error deleting trip:', err);
        if (err.response && err.response.data && err.response.data.message) {
          alert(`Cannot delete trip: ${err.response.data.message}`);
        } else {
          alert(`Failed to delete trip: ${err.error}`);
        }
      }
    }
  };

  const handleAddTrip = async () => {
    try {
      console.log("Adding new trip:", newTrip);
      if (!newTrip.from || !newTrip.to || !newTrip.departureDate || !newTrip.departureTime || 
          !newTrip.arrivalDate || !newTrip.arrivalTime || !newTrip.price || !newTrip.totalSeats || 
          !newTrip.busNumber || !newTrip.operator) {
        alert('Please fill in all required fields');
        return;
      }
      const price = parseFloat(newTrip.price);
      const totalSeats = parseInt(newTrip.totalSeats);
      
      if (isNaN(price) || price <= 0) {
        alert('Price must be a valid positive number');
        return;
      }
      if (isNaN(totalSeats) || totalSeats < 1 || totalSeats > 100) {
        alert('Total seats must be a valid number between 1 and 100');
        return;
      }
      
      const tripData = {
        from: newTrip.from.trim(),
        to: newTrip.to.trim(),
        departureDate: newTrip.departureDate,
        departureTime: newTrip.departureTime,
        arrivalDate: newTrip.arrivalDate,
        arrivalTime: newTrip.arrivalTime,
        price: price,
        totalSeats: totalSeats,
        availableSeats: totalSeats, // Initially all seats are available
        busNumber: newTrip.busNumber.trim(),
        operator: newTrip.operator.trim(),
        description: newTrip.description || '',
        status: 'active'
      };
      
      console.log('Sending trip data:', tripData);

      const response = await adminApi.createTrip(tripData);
      
      if (response.success) {
        setShowAddModal(false);
        setNewTrip({
          from: '',
          to: '',
          departureDate: '',
          departureTime: '',
          arrivalDate: '',
          arrivalTime: '',
          price: '',
          totalSeats: '',
          busNumber: '',
          operator: '',
          description: ''
        });
        fetchTrips();
        alert('Trip added successfully!');
      }
    } catch (err) {
      console.error('Error adding trip:', err);
      
      // Handle validation errors from backend
      if (err.response && err.response.data && err.response.data.errors) {
        const errorMessages = err.response.data.errors.join('\n');
        alert(`Validation failed:\n\n${errorMessages}`);
      } else {
        alert(`Failed to add trip: ${err.message}`);
      }
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewTrip(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleUpdateTrip = async () => {
    try {
      
      if (!newTrip.from || !newTrip.to || !newTrip.departureDate || !newTrip.departureTime || 
          !newTrip.arrivalDate || !newTrip.arrivalTime || !newTrip.price || !newTrip.totalSeats || 
          !newTrip.busNumber || !newTrip.operator) {
        alert('Please fill in all required fields');
        return;
      }

      const price = parseFloat(newTrip.price);
      const totalSeats = parseInt(newTrip.totalSeats);
      
      if (isNaN(price) || price <= 0) {
        alert('Price must be a valid positive number');
        return;
      }
      if (isNaN(totalSeats) || totalSeats < 1 || totalSeats > 100) {
        alert('Total seats must be a valid number between 1 and 100');
        return;
      }
      
      const tripData = {
        from: newTrip.from.trim(),
        to: newTrip.to.trim(),
        departureDate: newTrip.departureDate,
        departureTime: newTrip.departureTime,
        arrivalDate: newTrip.arrivalDate,
        arrivalTime: newTrip.arrivalTime,
        price: price,
        totalSeats: totalSeats,
        busNumber: newTrip.busNumber.trim(),
        operator: newTrip.operator.trim(),
        description: newTrip.description || '',
        status: 'active'
      };
      
      console.log('Sending trip data:', tripData);

      const response = await adminApi.updateTrip(editingTrip.id, tripData);
      
      if (response.success) {
        setShowEditModal(false);
        setEditingTrip(null);
        setNewTrip({
          from: '',
          to: '',
          departureDate: '',
          departureTime: '',
          arrivalDate: '',
          arrivalTime: '',
          price: '',
          totalSeats: '',
          busNumber: '',
          operator: '',
          description: ''
        });
        fetchTrips();
        alert('Trip updated successfully!');
      }
    } catch (err) {
      console.error('Error updating trip:', err);
      
      // Handle validation errors from backend
      if (err.response && err.response.data && err.response.data.errors) {
        const errorMessages = err.response.data.errors.join('\n');
        alert(`Validation failed:\n\n${errorMessages}`);
      } else {
        alert(`Failed to update trip: ${err.message}`);
      }
    }
  };

  if (loading) {
    return (
      <div className="section">
        <div className="section-header">
          <h3 className="section-title">Trip Management</h3>
        </div>
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="section">
        <div className="section-header">
          <h3 className="section-title">Trip Management</h3>
        </div>
        <ErrorMessage message={error} onRetry={fetchTrips} />
      </div>
    );
  }
    return (
      <div className="section">
        <div className="section-header">
          <h3 className="section-title">Trip Management</h3>
          <div className="section-actions">
            <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
              Add New Trip
            </button>
            <button className="btn btn-outline">
              All Trips
            </button>
          </div>
        </div>
        
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Route</th>
                <th>Departure</th>
                <th>Arrival</th>
                <th>Price</th>
                <th>Available Seats</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {trips.map((trip) => (
                <tr key={trip.id}>
                  <td>{trip.id}</td>
                  <td>{trip.route}</td>
                  <td>{trip.departure}</td>
                  <td>{trip.arrival}</td>
                  <td>{trip.price}</td>
                  <td>
                    <span style={{ 
                      color: trip.availableSeats > 10 ? '#4caf50' : trip.availableSeats > 0 ? '#ff9800' : '#f44336',
                      fontWeight: 'bold'
                    }}>
                      {trip.availableSeats}/{trip.totalSeats}
                    </span>
                  </td>
                  <td>
                    <span className={`status-badge ${trip.status === 'active' ? 'confirmed' : 'pending'}`}>
                      {trip.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="action-btn edit"
                        onClick={() => handleEditTrip(trip)}
                        title="Edit"
                      >
                        <svg viewBox="0 0 24 24" className="action-icon">
                          <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                        </svg>
                      </button>
                      <button
                        className="action-btn delete"
                        onClick={() => handleDeleteTrip(trip.id)}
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

        {/* Add Trip Modal */}
        {showAddModal && (
          <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3>Add New Trip</h3>
                <button 
                  className="modal-close" 
                  onClick={() => setShowAddModal(false)}
                >
                  ×
                </button>
              </div>
              
              <div className="modal-body">
                <div className="form-row">
                  <div className="form-group">
                    <label>From *</label>
                    <input
                      type="text"
                      name="from"
                      value={newTrip.from}
                      onChange={handleInputChange}
                      placeholder="Departure city"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>To *</label>
                    <input
                      type="text"
                      name="to"
                      value={newTrip.to}
                      onChange={handleInputChange}
                      placeholder="Destination city"
                      required
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Departure Date *</label>
                    <input
                      type="date"
                      name="departureDate"
                      value={newTrip.departureDate}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Departure Time *</label>
                    <input
                      type="time"
                      name="departureTime"
                      value={newTrip.departureTime}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
               

                <div className="form-row">
                  <div className="form-group">
                    <label>Arrival Date</label>
                    <input
                      type="date"
                      name="arrivalDate"
                      value={newTrip.arrivalDate}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>Arrival Time</label>
                    <input
                      type="time"
                      name="arrivalTime"
                      value={newTrip.arrivalTime}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Price ($) *</label>
                    <input
                      type="number"
                      name="price"
                      value={newTrip.price}
                      onChange={handleInputChange}
                      placeholder="0.00"
                      step="0.01"
                      min="0"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Total Seats *</label>
                    <input
                      type="number"
                      name="totalSeats"
                      value={newTrip.totalSeats}
                      onChange={handleInputChange}
                      placeholder="50"
                      min="1"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Bus Number *</label>
                    <input
                      type="text"
                      name="busNumber"
                      value={newTrip.busNumber}
                      onChange={handleInputChange}
                      placeholder="e.g., B-001"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Operator *</label>
                    <input
                      type="text"
                      name="operator"
                      value={newTrip.operator}
                      onChange={handleInputChange}
                      placeholder="e.g., ABC Travels"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    name="description"
                    value={newTrip.description}
                    onChange={handleInputChange}
                    placeholder="Trip description (optional)"
                    rows="3"
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button 
                  className="btn btn-outline" 
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </button>
                <button 
                  className="btn btn-primary" 
                  onClick={handleAddTrip}
                >
                  Add Trip
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Edit Trip Modal */}
        {showEditModal && (
          <div className="modal-overlay" onClick={() => setShowEditModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3>Edit Trip</h3>
                <button 
                  className="modal-close" 
                  onClick={() => setShowEditModal(false)}
                >
                  ×
                </button>
              </div>
              
              <div className="modal-body">
                <div className="form-row">
                  <div className="form-group">
                    <label>From *</label>
                    <input
                      type="text"
                      name="from"
                      value={newTrip.from}
                      onChange={handleInputChange}
                      placeholder="Departure city"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>To *</label>
                    <input
                      type="text"
                      name="to"
                      value={newTrip.to}
                      onChange={handleInputChange}
                      placeholder="Destination city"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Departure Date *</label>
                    <input
                      type="date"
                      name="departureDate"
                      value={newTrip.departureDate}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Departure Time *</label>
                    <input
                      type="time"
                      name="departureTime"
                      value={newTrip.departureTime}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Arrival Date *</label>
                    <input
                      type="date"
                      name="arrivalDate"
                      value={newTrip.arrivalDate}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Arrival Time *</label>
                    <input
                      type="time"
                      name="arrivalTime"
                      value={newTrip.arrivalTime}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Price ($) *</label>
                    <input
                      type="number"
                      name="price"
                      value={newTrip.price}
                      onChange={handleInputChange}
                      placeholder="0.00"
                      step="0.01"
                      min="0"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Total Seats *</label>
                    <input
                      type="number"
                      name="totalSeats"
                      value={newTrip.totalSeats}
                      onChange={handleInputChange}
                      placeholder="50"
                      min="1"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Bus Number *</label>
                    <input
                      type="text"
                      name="busNumber"
                      value={newTrip.busNumber}
                      onChange={handleInputChange}
                      placeholder="e.g., BUS-001"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Operator *</label>
                    <input
                      type="text"
                      name="operator"
                      value={newTrip.operator}
                      onChange={handleInputChange}
                      placeholder="e.g., ABC Travels"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    name="description"
                    value={newTrip.description}
                    onChange={handleInputChange}
                    placeholder="Trip description (optional)"
                    rows="3"
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button 
                  className="btn btn-outline" 
                  onClick={() => setShowEditModal(false)}
                >
                  Cancel
                </button>
                <button 
                  className="btn btn-primary" 
                  onClick={handleUpdateTrip}
                >
                  Update Trip
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };