import React, { useState } from "react";

export default function AccountProfile() {
  const [userProfile, setUserProfile] = useState({
    name: "Alex Johnson",
    email: "alex.johnson@email.com",
    secondaryEmail: "john.doe@gmail.com",
    password: "************",
    phone: "+1 000-000-0000",
    address: "St 32 main downtown, Los Angeles, California, USA",
    dateOfBirth: "01-01-1992",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  });

  const [open, setOpen] = useState(false);
  const [field, setField] = useState("");
  const [tempValue, setTempValue] = useState("");

  //opeing the modal
  const handleOpen = (selectedField) => {
    setField(selectedField);
    setTempValue(userProfile[selectedField] || "");
    setOpen(true);
  };

  // Closing the modal
  const handleClose = () => {
    setOpen(false);
    setField("");
    setTempValue("");
  };

  // Save updated field
  const handleSave = () => {
    setUserProfile((prev) => ({
      ...prev,
      [field]: tempValue,
    }));
    setOpen(false);
  };

  return (
    <>
      <style>
        {`
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          .account-container {
            max-width: 800px;
            margin: 0 auto;
            padding: 40px 20px;
            font-family: "Montserrat", sans-serif;
            min-height: 100vh;
          }

          .profile-header {
            text-align: center;
            margin-bottom: 40px;
            background: white;
            padding: 40px 30px;
            border-radius: 16px;
          }

          .avatar-container {
            position: relative;
            display: inline-block;
            margin-bottom: 20px;
          }

          .avatar {
            width: 120px;
            height: 120px;
            border-radius: 50%;
            object-fit: cover;
            border: 4px solid #1976d2;
          }

          .edit-icon {
            position: absolute;
            bottom: 8px;
            right: 8px;
            width: 32px;
            height: 32px;
            background: #ff4757;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            border: 3px solid white;
          }

          .edit-icon svg {
            width: 16px;
            height: 16px;
            fill: white;
          }

          .profile-name {
            font-size: 28px;
            font-weight: 600;
            color: #2c3e50;
            margin-bottom: 8px;
          }

          .profile-email {
            font-size: 16px;
            color: #7f8c8d;
          }

          .account-section {
            background: white;
            border-radius: 16px;
            padding: 30px;
          }

          .section-details {
            border: 1px solid rgba(224, 224, 224, 0.74);
            background-color: #f8f9ff;
            padding: 30px;
            border-radius: 16px;
          }

          .section-title {
            font-size: 24px;
            font-weight: 600;
            color: #2c3e50;
            margin-bottom: 30px;
          }

          .field-group {
            margin-bottom: 28px;
          }

          .field-label {
            font-size: 14px;
            font-weight: 500;
            color: #7f8c8d;
            margin-bottom: 8px;
            display: block;
          }

          .field-value {
            font-size: 16px;
            color: #2c3e50;
            font-weight: 500;
            margin-bottom: 12px;
          }

          .field-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 12px;
          }

          .change-btn {
            background: #f8f9ff;
            color: #1976d2;
            border: 1px solid #1976d2;
            padding: 8px 20px;
            border-radius: 8px;
            font-size: 14px;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.2s ease;
          }

          /* Modal */
          .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
          }

          .modal-container {
            background: white;
            padding: 20px;
            border-radius: 10px;
            width: 90%;
            max-width: 400px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
          }

          .modal-title {
            margin-bottom: 15px;
            text-align: center;
            font-size: 18px;
            font-weight: bold;
          }

          .modal-inputs {
            display: flex;
            flex-direction: column;
            gap: 10px;
          }

          .modal-inputs input {
            padding: 10px;
            border-radius: 6px;
            border: 1px solid #ccc;
            outline: none;
          }

          .modal-inputs input:focus {
            border-color: #1976d2;
          }

          .modal-buttons {
            display: flex;
            justify-content: space-between;
            margin-top: 15px;
          }

          .save-btn {
            background: #1976d2;
            color: white;
            border: none;
            padding: 8px 15px;
            border-radius: 6px;
            cursor: pointer;
          }

          .cancel-btn {
            background: #ccc;
            color: black;
            border: none;
            padding: 8px 15px;
            border-radius: 6px;
            cursor: pointer;
          }

          @media (max-width: 480px) {
            .modal-container {
              width: 95%;
              padding: 15px;
            }
          }
        `}
      </style>

      <div className="account-container">
        {/* Profile Header */}
        <div className="profile-header">
          <div className="avatar-container">
            <img src={userProfile.avatar} alt={userProfile.name} className="avatar" />
            <div className="edit-icon">
              <svg viewBox="0 0 24 24">
                <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
              </svg>
            </div>
          </div>
          <h1 className="profile-name">{userProfile.name}</h1>
          <p className="profile-email">{userProfile.email}</p>
        </div>

        {/* Account Section */}
        <div className="account-section">
          <h2 className="section-title">Account</h2>
          <div className="section-details">
            {/* Name Field */}
            <div className="field-group">
              <div className="field-row">
                <div style={{ flex: 1 }}>
                  <label className="field-label">Name</label>
                  <div className="field-value">{userProfile.name}</div>
                </div>
                <button className="change-btn" onClick={() => handleOpen("name")}>
                  Change
                </button>
              </div>
            </div>

            {/* Email */}
            <div className="field-group">
              <div className="field-row">
                <div style={{ flex: 1 }}>
                  <label className="field-label">Email</label>
                  <div className="field-value">{userProfile.email}</div>
                </div>
                <button className="change-btn" onClick={() => handleOpen("email")}>
                  Change
                </button>
              </div>
            </div>

            {/* Password */}
            <div className="field-group">
              <div className="field-row">
                <div style={{ flex: 1 }}>
                  <label className="field-label">Password</label>
                  <div className="field-value">{userProfile.password}</div>
                </div>
                <button className="change-btn" onClick={() => handleOpen("password")}>
                  Change
                </button>
              </div>
            </div>

            {/* Address */}
            <div className="field-group">
              <div className="field-row">
                <div style={{ flex: 1 }}>
                  <label className="field-label">Address</label>
                  <div className="field-value">{userProfile.address}</div>
                </div>
                <button className="change-btn" onClick={() => handleOpen("address")}>
                  Change
                </button>
              </div>
            </div>
            {/* Date of Birth */}
            <div className="field-group">
              <div className="field-row">
                <div style={{ flex: 1 }}>
                  <label className="field-label">Date of Birth</label>
                  <div className="field-value" >{userProfile.dateOfBirth}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {open && (
        <div className="modal-overlay">
          <div className="modal-container">
            <h3 className="modal-title">Update {field}</h3>

            <div className="modal-inputs">
              <input
                type={field === "password" ? "password" : "text"}
                value={tempValue}
                onChange={(e) => setTempValue(e.target.value)}
                placeholder={`Enter new ${field}`}
              />
            </div>

            <div className="modal-buttons">
              <button onClick={handleSave} className="save-btn">
                Save
              </button>
              <button onClick={handleClose} className="cancel-btn">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
