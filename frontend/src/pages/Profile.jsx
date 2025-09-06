import React, { useEffect, useState } from "react";
import BookingCard from "../components/BookingCard";
import "./Profile.css";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  // Dummy API simulation
  useEffect(() => {
    try {
      // You can replace this with your API call later
      const userData = {
        name: "Alex Johnson",
        email: "alex.johnson@email.com",
        avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      };


      setUser(userData);
      
    } catch (err) {
      setError("Failed to load profile");
    }
  }, []);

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
          src={user?.avatar}
          alt={user?.name}
          className="profile-avatar"
        />
        <div className="profile-details">
          <h2>{user?.name}</h2>
          <div className="email">{user?.email}</div>
          <a href="/user-details" className="manage-profile">Manage Profile</a>
        </div>
      </div>
      
      <BookingCard />
    </div>
  );
}