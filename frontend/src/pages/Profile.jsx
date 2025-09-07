import React from "react";
import { useUser } from "../context/UserContext";
import BookingCard from "../components/BookingCard";
import "./Profile.css";

export default function Profile() {
  const { user, loading, error } = useUser();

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
          src={user?.avatar || "https://randomuser.me/api/portraits/men/32.jpg"}
          alt={user?.name || "User"}
          className="profile-avatar"
        />
        <div className="profile-details">
          <h2>{user?.name || "Loading..."}</h2>
          <div className="email">{user?.email || "Loading..."}</div>
          <a href="/user-details" className="manage-profile">Manage Profile</a>
        </div>
      </div>
      
      <BookingCard />
    </div>
  );
}