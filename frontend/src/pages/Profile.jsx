import React from "react";
import { useUser } from "../context/UserContext";
import BookingCard from "../components/BookingCard";
import "./Profile.css";
import { useNavigate } from "react-router-dom";
export default function Profile() {
  const { user, loading, error } = useUser();
  const navigate = useNavigate();
  if (loading) {
    return (
      <div className="profile-container">
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          minHeight: '50vh',
          fontSize: '18px'
        }}>
          Loading profile...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error">{error}</div>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-info">
        <img
          src={user?.avatar }
          alt={user?.name || "User"}
          className="profile-avatar"
        />
        <div className="profile-details">
          <h2>{user?.name || "Loading..."}</h2>
          <div className="email">{user?.email || "Loading..."}</div>
          <button onClick={() => navigate("/user-details")} >Manage Profile</button>
        </div>
      </div>
      
      <BookingCard />
    </div>
  );
}