import React, { useState, useEffect } from 'react';
import { adminApi } from '../../api/adminApi';
import { useToast } from '../../context/ToastContext';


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

export default function AllTrips() {
  const { showSuccess, showError, showWarning } = useToast();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingTrip, setEditingTrip] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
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
      showError('Failed to load trips. Please try again.');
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
      showError('Failed to open edit form. Please try again.');
    }
  };

  // Comprehensive validation function
  const validateTripData = (tripData) => {
    const errors = [];

    // Required field validation
    if (!tripData.from || tripData.from.trim().length === 0) {
      errors.push('Departure location is required');
    }
    if (!tripData.to || tripData.to.trim().length === 0) {
      errors.push('Arrival location is required');
    }
    if (!tripData.departureDate) {
      errors.push('Departure date is required');
    }
    if (!tripData.departureTime) {
      errors.push('Departure time is required');
    }
    if (!tripData.arrivalDate) {
      errors.push('Arrival date is required');
    }
    if (!tripData.arrivalTime) {
      errors.push('Arrival time is required');
    }
    if (!tripData.price || tripData.price.toString().trim().length === 0) {
      errors.push('Price is required');
    }
    if (!tripData.totalSeats || tripData.totalSeats.toString().trim().length === 0) {
      errors.push('Total seats is required');
    }
    if (!tripData.busNumber || tripData.busNumber.trim().length === 0) {
      errors.push('Bus number is required');
    }
    if (!tripData.operator || tripData.operator.trim().length === 0) {
      errors.push('Operator name is required');
    }

    // Location validation
    if (tripData.from && tripData.to && tripData.from.trim().toLowerCase() === tripData.to.trim().toLowerCase()) {
      errors.push('Departure and arrival locations cannot be the same');
    }

    // Date and time validation
    if (tripData.departureDate && tripData.arrivalDate) {
      const departureDate = new Date(tripData.departureDate);
      const arrivalDate = new Date(tripData.arrivalDate);
      
      if (arrivalDate < departureDate) {
        errors.push('Arrival date cannot be before departure date');
      }
      
      // If same date, check time
      if (arrivalDate.toDateString() === departureDate.toDateString() && tripData.departureTime && tripData.arrivalTime) {
        const departureTime = tripData.departureTime;
        const arrivalTime = tripData.arrivalTime;
        
        if (arrivalTime <= departureTime) {
          errors.push('Arrival time must be after departure time');
        }
      }
    }

    // Future date validation
    if (tripData.departureDate) {
      const departureDate = new Date(tripData.departureDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0); // Reset time to start of day
      
      if (departureDate < today) {
        errors.push('Departure date cannot be in the past');
      }
    }

    // Price validation
    if (tripData.price) {
      const price = parseFloat(tripData.price);
      if (isNaN(price)) {
        errors.push('Price must be a valid number');
      } else if (price <= 0) {
        errors.push('Price must be greater than 0');
      } else if (price > 10000) {
        errors.push('Price cannot exceed $10,000');
      } else if (price < 1) {
        errors.push('Price must be at least $1');
      }
    }

    // Seats validation
    if (tripData.totalSeats) {
      const seats = parseInt(tripData.totalSeats);
      if (isNaN(seats)) {
        errors.push('Total seats must be a valid number');
      } else if (seats < 1) {
        errors.push('Total seats must be at least 1');
      } else if (seats > 100) {
        errors.push('Total seats cannot exceed 100');
      }
    }

    // String length validation
    if (tripData.from && tripData.from.trim().length < 2) {
      errors.push('Departure location must be at least 2 characters');
    }
    if (tripData.to && tripData.to.trim().length < 2) {
      errors.push('Arrival location must be at least 2 characters');
    }
    if (tripData.busNumber && tripData.busNumber.trim().length < 2) {
      errors.push('Bus number must be at least 2 characters');
    }
    if (tripData.operator && tripData.operator.trim().length < 2) {
      errors.push('Operator name must be at least 2 characters');
    }

    // Time format validation
    if (tripData.departureTime && !/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(tripData.departureTime)) {
      errors.push('Departure time must be in HH:MM format (e.g., 14:30)');
    }
    if (tripData.arrivalTime && !/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(tripData.arrivalTime)) {
      errors.push('Arrival time must be in HH:MM format (e.g., 14:30)');
    }

    return errors;
  };

  const handleDeleteTrip = async (tripId) => {
    if (window.confirm("Are you sure you want to delete this trip?")) {
      try {
        const response = await adminApi.deleteTrip(tripId);
        
        if (response.success) {
          setTrips(trips.filter(trip => trip.id !== tripId));
          showSuccess(`Trip deleted successfully!`);
        }
      } catch (err) {
        console.error('Error deleting trip:', err);
        if (err.response && err.response.data && err.response.data.message) {
          showError(`Cannot delete trip: ${err.response.data.message}`);
        } else {
          showError(`Failed to delete trip: ${err.error}`);
        }
      }
    }
  };

  const handleAddTrip = async () => {
    try {
      console.log("Adding new trip:", newTrip);
      
      // Run comprehensive validation
      const validationErrors = validateTripData(newTrip);
      if (validationErrors.length > 0) {
        showError(validationErrors[0]); // Show first error
        return;
      }
      
      // Additional data type validation
      const price = parseFloat(newTrip.price);
      const totalSeats = parseInt(newTrip.totalSeats);
      
      if (isNaN(price)) {
        showError('Price must be a valid number');
        return;
      }
      if (isNaN(totalSeats)) {
        showError('Total seats must be a valid number');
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
        setFieldErrors({});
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
        showSuccess('Trip added successfully!');
      }
    } catch (err) {
      
      console.error('Error adding trip:', err);
      if (err.response && err.response.data) {
       
        if (err.response.data.errors && Array.isArray(err.response.data.errors)) {
          
          const errorMessages = err.response.data.errors.join(', ');
          showError(errorMessages);
        } else if (err.response.data.message) {
          showError(err.response.data.message); 
        } else if (err.response.data.error) {
          showError(err.response.data.error);
        } else {
          // Fallback: try to extract any error message from the response
          const errorMsg = err.response.data.message || err.response.data.error || err.message || 'Unknown error';
          showError(`Failed to add trip: ${errorMsg}`);
        }
      } else {
        showError(`Failed to add trip: ${err.message || 'Unknown error'}`);
      }
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewTrip(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Real-time validation
    const errors = validateField(name, value);
    setFieldErrors(prev => ({
      ...prev,
      [name]: errors.length > 0 ? errors[0] : null
    }));
  };

  // Real-time validation for individual fields
  const validateField = (fieldName, value) => {
    const errors = [];
    
    switch (fieldName) {
      case 'from':
      case 'to':
        if (value && value.trim().length < 2) {
          errors.push(`${fieldName === 'from' ? 'Departure' : 'Arrival'} location must be at least 2 characters`);
        }
        break;
      case 'price':
        if (value) {
          const price = parseFloat(value);
          if (isNaN(price)) {
            errors.push('Price must be a valid number');
          } else if (price <= 0) {
            errors.push('Price must be greater than 0');
          } else if (price > 10000) {
            errors.push('Price cannot exceed $10,000');
          }
        }
        break;
      case 'totalSeats':
        if (value) {
          const seats = parseInt(value);
          if (isNaN(seats)) {
            errors.push('Total seats must be a valid number');
          } else if (seats < 1) {
            errors.push('Total seats must be at least 1');
          } else if (seats > 100) {
            errors.push('Total seats cannot exceed 100');
          }
        }
        break;
      case 'departureTime':
      case 'arrivalTime':
        if (value && !/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(value)) {
          errors.push(`${fieldName === 'departureTime' ? 'Departure' : 'Arrival'} time must be in HH:MM format (e.g., 14:30)`);
        }
        break;
      case 'busNumber':
      case 'operator':
        if (value && value.trim().length < 2) {
          errors.push(`${fieldName === 'busNumber' ? 'Bus number' : 'Operator name'} must be at least 2 characters`);
        }
        break;
    }
    
    return errors;
  };

  const handleUpdateTrip = async () => {
    try {
      
      // Run comprehensive validation
      const validationErrors = validateTripData(newTrip);
      if (validationErrors.length > 0) {
        showError(validationErrors[0]); // Show first error
        return;
      }
      
      // Additional data type validation
      const price = parseFloat(newTrip.price);
      const totalSeats = parseInt(newTrip.totalSeats);
      
      if (isNaN(price)) {
        showError('Price must be a valid number');
        return;
      }
      if (isNaN(totalSeats)) {
        showError('Total seats must be a valid number');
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
        setFieldErrors({});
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
        showSuccess('Trip updated successfully!');
      }
    } catch (err) {
      console.error('Error updating trip:', err);
      
      // Handle validation errors from backend
      if (err.response && err.response.data) {
        
        // Check for different error formats
        if (err.response.data.errors && Array.isArray(err.response.data.errors)) {
         
          const errorMessages = err.response.data.errors.join(', ');
          showError(errorMessages); 
        } else if (err.response.data.message) {
          showError(err.response.data.message);
        } else if (err.response.data.error) {
          showError(err.response.data.error); 
        } else {
         
          const errorMsg = err.response.data.message || err.response.data.error || err.message || 'Unknown error';
          showError(`Failed to update trip: ${errorMsg}`);
        }
      } else {
        showError(`Failed to update trip: ${err.message || 'Unknown error'}`);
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