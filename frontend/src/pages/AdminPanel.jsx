import React, { useState, useEffect } from "react";
import { useUser } from "../context/UserContext";
import { adminApi } from "../api/adminApi";
import AllTrips from "../components/Admin Panel/AllTrips";
import BookingDetails from "../components/Admin Panel/BookingDetails";

// Loading component
const LoadingSpinner = () => (
  <div style={{ 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    padding: '40px',
    fontSize: '16px',
    color: '#666'
  }}>
    <div style={{ marginRight: '10px' }}>⏳</div>
    Loading...
  </div>
);

// Error component
const ErrorMessage = ({ message, onRetry }) => (
  <div style={{ 
    display: 'flex', 
    flexDirection: 'column',
    justifyContent: 'center', 
    alignItems: 'center', 
    padding: '40px',
    color: '#f44336',
    backgroundColor: '#ffebee',
    borderRadius: '8px',
    margin: '20px 0'
  }}>
    <div style={{ fontSize: '18px', marginBottom: '10px' }}>❌ Error</div>
    <div style={{ marginBottom: '15px', textAlign: 'center' }}>{message}</div>
    {onRetry && (
      <button 
        onClick={onRetry}
        style={{
          padding: '8px 16px',
          backgroundColor: '#f44336',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Retry
      </button>
    )}
  </div>
);



// Main Dashboard Component
export default function AdminDashboard() {
  const { user } = useUser();
  const [dashboardStats, setDashboardStats] = useState({
    totalTrips: 0,
    totalBookings: 0,
    upcomingDepartures: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check if user is admin
  useEffect(() => {
    if (user && user.role !== 'admin') {
      setError('Access denied. Admin privileges required.');
      setLoading(false);
      return;
    }
  }, [user]);

  // Fetch dashboard statistics
  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('Fetching dashboard stats from API...');
      const response = await adminApi.getDashboardStats();
      
      if (response.success && response.data) {
        setDashboardStats({
          totalTrips: response.data.totalTrips || 0,
          totalBookings: response.data.totalBookings || 0,
          upcomingDepartures: response.data.upcomingDepartures || 0
        });
        console.log('Dashboard stats loaded:', response.data);
      } else {
        throw new Error('Invalid response format from server');
      }
    } catch (err) {
      console.error('Error fetching dashboard stats:', err);
      setError(err.message || 'Failed to load dashboard statistics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user && user.role === 'admin') {
      console.log('User is admin, fetching dashboard stats...');
      fetchDashboardStats();
    } else if (user) {
      console.log('User is not admin:', user.role);
    } else {
      console.log('No user found');
    }
  }, [user]);

  // Show loading state
  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1 className="dashboard-title">Admin Dashboard</h1>
          <p className="dashboard-subtitle">Loading...</p>
        </div>
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1 className="dashboard-title">Admin Dashboard</h1>
          <p className="dashboard-subtitle">Error</p>
        </div>
        <ErrorMessage 
          message={error} 
          onRetry={user?.role === 'admin' ? fetchDashboardStats : null}
        />
      </div>
    );
  }

  return (
    <>
      <style>
        {`
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
            background-color: #f8f9ff;
          }

          .dashboard-container {
            max-width: 1200px;
            margin: 10px auto;
            padding: 24px;
            background: white;
            min-height: 100vh;
          }

          .dashboard-header {
            margin-bottom: 32px;
          }

          .dashboard-title {
            font-size: 28px;
            font-weight: 600;
            color: #333;
            margin-bottom: 8px;
          }

          .dashboard-subtitle {
            color: #666;
            font-size: 16px;
          }

          .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 24px;
            margin-bottom: 40px;
          }

          .stat-card {
            background: white;
            border-radius: 12px;
            border-left: 4px solid transparent;
          }

          .stat-card.trips {
            border-left-color: #2196f3;
          }

          .stat-card.bookings {
            border-left-color: #4caf50;
          }

          .stat-card.departures {
            border-left-color: #ff9800;
          }

          .stat-number {
            font-size: 32px;
            font-weight: 700;
            margin-bottom: 8px;
          }

          .stat-card.trips .stat-number {
            color: #2196f3;
          }

          .stat-card.bookings .stat-number {
            color: #4caf50;
          }

          .stat-card.departures .stat-number {
            color: #ff9800;
          }

          .stat-label {
            color: #666;
            font-size: 14px;
            font-weight: 500;
          }

          .section {
            background: white;
            border-radius: 12px;
            padding: 24px;
            margin-bottom: 32px;
          }

          .section-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 24px;
          }

          .section-title {
            font-size: 20px;
            font-weight: 600;
            color: #333;
          }

          .section-actions {
            display: flex;
            gap: 12px;
          }

          .btn {
            padding: 8px 16px;
            border-radius: 6px;
            font-size: 14px;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.2s ease;
            border: none;
          }

          .btn-primary {
            background: #2196f3;
            color: white;
          }

          .btn-primary:hover {
            background: #1976d2;
          }

          .btn-outline {
            background: transparent;
            color: #2196f3;
            border: 1px solid #2196f3;
          }

          .btn-outline:hover {
            background: #f8fbff;
          }

          .table-container {
            overflow-x: auto;
          }

          .data-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 14px;
          }

          .data-table th {
            background: #f8f9ff;
            padding: 12px;
            text-align: left;
            font-weight: 600;
            color: #333;
            border-bottom: 2px solid #e0e0e0;
          }

          .data-table td {
            padding: 16px 12px;
            border-bottom: 1px solid #f0f0f0;
            color: #333;
          }

          .data-table tr:hover {
            background: #f8f9ff;
          }

          .action-buttons {
            display: flex;
            gap: 8px;
          }

          .action-btn {
            width: 32px;
            height: 32px;
            border-radius: 6px;
            border: none;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.2s ease;
          }

          .action-btn.edit {
            background: #f8fbff;
            color: #2196f3;
          }

          .action-btn.edit:hover {
            background: #2196f3;
            color: white;
          }

          .action-btn.delete {
            background: #fff5f5;
            color: #f44336;
          }

          .action-btn.delete:hover {
            background: #f44336;
            color: white;
          }

          .action-icon {
            width: 16px;
            height: 16px;
            fill: currentColor;
          }

          .status-badge {
            padding: 4px 12px;
            border-radius: 16px;
            font-size: 12px;
            font-weight: 500;
            text-transform: uppercase;
          }

          .status-badge.confirmed {
            background: #e8f5e8;
            color: #2e7d32;
          }

          .status-badge.pending {
            background: #fff3e0;
            color: #ef6c00;
          }

          .qr-status {
            display: flex;
            justify-content: center;
          }

          .qr-indicator {
            font-size: 20px;
          }

          .qr-indicator.verified {
            color: #4caf50;
          }

          .qr-indicator.unverified {
            color: #f44336;
          }

          /* Modal Styles */
          .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
          }

          .modal-content {
            background: white;
            border-radius: 12px;
            width: 90%;
            max-width: 600px;
            max-height: 90vh;
            overflow-y: auto;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
          }

          .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20px 24px;
            border-bottom: 1px solid #e0e0e0;
          }

          .modal-header h3 {
            margin: 0;
            font-size: 20px;
            font-weight: 600;
            color: #333;
          }

          .modal-close {
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
            color: #666;
            padding: 0;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            transition: all 0.2s ease;
          }

          .modal-close:hover {
            background: #f5f5f5;
            color: #333;
          }

          .modal-body {
            padding: 24px;
          }

          .form-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 16px;
            margin-bottom: 16px;
          }

          .form-group {
            display: flex;
            flex-direction: column;
          }

          .form-group label {
            font-size: 14px;
            font-weight: 500;
            color: #333;
            margin-bottom: 6px;
          }

          .form-group input,
          .form-group textarea {
            padding: 10px 12px;
            border: 1px solid #ddd;
            border-radius: 6px;
            font-size: 14px;
            transition: border-color 0.2s ease;
          }

          .form-group input:focus,
          .form-group textarea:focus {
            outline: none;
            border-color: #2196f3;
            box-shadow: 0 0 0 2px rgba(33, 150, 243, 0.1);
          }

          .form-group textarea {
            resize: vertical;
            min-height: 80px;
          }

          .modal-footer {
            display: flex;
            justify-content: flex-end;
            gap: 12px;
            padding: 20px 24px;
            border-top: 1px solid #e0e0e0;
            background: #f8f9ff;
            border-radius: 0 0 12px 12px;
          }

          @media (max-width: 768px) {
            .dashboard-container {
              padding: 16px;
            }

            .section-header {
              flex-direction: column;
              align-items: flex-start;
              gap: 16px;
            }

            .section-actions {
              width: 100%;
              justify-content: flex-end;
            }

            .stats-grid {
              grid-template-columns: 1fr;
            }

            .data-table {
              font-size: 12px;
            }

            .data-table th,
            .data-table td {
              padding: 8px;
            }

            .modal-content {
              width: 95%;
              margin: 20px;
            }

            .form-row {
              grid-template-columns: 1fr;
            }

            .modal-footer {
              flex-direction: column;
            }

            .modal-footer .btn {
              width: 100%;
            }
          }
        `}
      </style>

      <div className="dashboard-container">
        
        <div className="dashboard-header">
          <h1 className="dashboard-title">Admin Dashboard</h1>
          <p className="dashboard-subtitle">Admin Overview</p>
        </div>

        
        <div className="stats-grid">
          <div className="stat-card trips">
            <div className="stat-number">{dashboardStats.totalTrips}</div>
            <div className="stat-label">Total Trips</div>
          </div>
          <div className="stat-card bookings">
            <div className="stat-number">{dashboardStats.totalBookings}</div>
            <div className="stat-label">Total Bookings</div>
          </div>
          <div className="stat-card departures">
            <div className="stat-number">{dashboardStats.upcomingDepartures}</div>
            <div className="stat-label">Upcoming Departures</div>
          </div>
        </div>

        <AllTrips/>

        <BookingDetails/>
      </div>
    </>
  );
}