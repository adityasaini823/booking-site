import React, { useState, useEffect } from "react";
import { useUser } from "../context/UserContext";
import { useToast } from "../context/ToastContext";
import { userApi } from "../api/userApi";

export default function AccountProfile() {
  const { user: contextUser } = useUser();
  const { showSuccess, showError } = useToast();



  const [userProfile, setUserProfile] = useState({
    name: "",
    email: "",
    secondaryEmail: "",
    password: "************",
    phone: "",
    address: "",
    dateOfBirth: "",
    avatar: "",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await userApi.getUserProfile();

        if (response.success && response.user) {
          const userData = response.user;
          console.log("User data:", userData);
          console.log("Avatar URL:", userData.avatar);
          setUserProfile({
            name: userData.name || "",
            email: userData.email || "",
            password: "************",
            phone: userData.phone || "N/A",
            address: userData.address || "N/A",
            dateOfBirth: userData.dateOfBirth || "N/A",
            avatar: userData.avatar || "https://randomuser.me/api/portraits/men/32.jpg",
          });
        }
      } catch (err) {
        console.error("Error fetching user profile:", err);
        setError(err.message || "Failed to load user profile");
        showError("Failed to load user profile. Using cached data.");

        // Fallback to context user data if API fails
        if (contextUser) {
          setUserProfile({
            name: contextUser.name || "",
            email: contextUser.email || "",
            password: "************",
            phone: contextUser.phone || "",
            address: contextUser.address || "",
            dateOfBirth: contextUser.dateOfBirth || "",
            avatar: contextUser.avatar || "https://randomuser.me/api/portraits/men/32.jpg",
          });
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, [contextUser]);

  const [open, setOpen] = useState(false);
  const [field, setField] = useState("");
  const [tempValue, setTempValue] = useState("");
  const [uploading, setUploading] = useState(false);


  const handleOpen = (selectedField) => {
    setField(selectedField);
    setTempValue(userProfile[selectedField] || "");
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setField("");
    setTempValue("");
  };

  const handleProfilePictureUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const allowedTypes = process.env.REACT_APP_ALLOWED_FILE_TYPES?.split(',') || [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/gif",
      "image/webp",
    ];
    if (!allowedTypes.includes(file.type)) {
      showError("Please select a valid image file (JPEG, PNG, GIF, or WebP)");
      return;
    }

    const maxFileSize = parseInt(process.env.REACT_APP_MAX_FILE_SIZE) || 5 * 1024 * 1024;
    if (file.size > maxFileSize) {
      const maxSizeMB = Math.round(maxFileSize / (1024 * 1024));
      showError(`File size must be less than ${maxSizeMB}MB`);
      return;
    }

    try {
      setUploading(true);
      const response = await userApi.uploadProfilePicture(file);

      if (response.success) {
        setUserProfile((prev) => ({
          ...prev,
          avatar: response.avatar,
        }));
        showSuccess("Profile picture updated successfully!");
      }
    } catch (err) {
      console.error("Error uploading profile picture:", err);
      showError(
        err.message || "Failed to upload profile picture. Please try again."
      );
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async () => {
    try {
      setUserProfile((prev) => ({
        ...prev,
        [field]: tempValue,
      }));

      const updateData = { [field]: tempValue };
      await userApi.updateUserProfile(updateData);

      setOpen(false);

      if (field === "password") {
        showSuccess("Password updated successfully!");
      } else if (field === "email") {
        showSuccess("Email updated successfully!");
      } else {
        showSuccess(
          `${
            field.charAt(0).toUpperCase() + field.slice(1)
          } updated successfully!`
        );
      }
    } catch (err) {
      console.error("Error updating profile:", err);
      setUserProfile((prev) => ({
        ...prev,
        [field]: userProfile[field], 
      }));
      setError(err.message || "Failed to update profile");
      showError(err.message || "Failed to update profile. Please try again.");
    }
  };

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          fontSize: "18px",
        }}
      >
        Loading user details...
      </div>
    );
  }

  if (error) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          color: "red",
          fontSize: "18px",
        }}
      >
        Error loading user details: {error}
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
            transition: all 0.2s ease;
          }

          .edit-icon:hover {
            background: #ff3742;
            transform: scale(1.05);
          }

          .edit-icon.uploading {
            background: #95a5a6;
            cursor: not-allowed;
          }

          .edit-icon svg {
            width: 16px;
            height: 16px;
            fill: white;
          }

          .file-input {
            display: none;
          }

          .spinner {
            animation: spin 1s linear infinite;
          }

          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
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
       
        <div className="profile-header">
          <div className="avatar-container">
            <img
              src={userProfile.avatar}
              alt={userProfile.name}
              className="avatar"
            />
            <input
              type="file"
              id="avatar-upload"
              className="file-input"
              accept={process.env.REACT_APP_ALLOWED_FILE_TYPES || "image/jpeg,image/jpg,image/png,image/gif,image/webp"}
              onChange={handleProfilePictureUpload}
              disabled={uploading}
            />
            <label
              htmlFor="avatar-upload"
              className={`edit-icon ${uploading ? "uploading" : ""}`}
              title={uploading ? "Uploading..." : "Change profile picture"}
            >
              {uploading ? (
                <svg viewBox="0 0 24 24" className="spinner">
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                    strokeDasharray="31.416"
                    strokeDashoffset="31.416"
                  >
                    <animate
                      attributeName="stroke-dasharray"
                      dur="2s"
                      values="0 31.416;15.708 15.708;0 31.416"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="stroke-dashoffset"
                      dur="2s"
                      values="0;-15.708;-31.416"
                      repeatCount="indefinite"
                    />
                  </circle>
                </svg>
              ) : (
                <svg viewBox="0 0 24 24">
                  <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
                </svg>
              )}
            </label>
          </div>
          <h1 className="profile-name">{userProfile.name}</h1>
          <p className="profile-email">{userProfile.email}</p>
        </div>

       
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
                <button
                  className="change-btn"
                  onClick={() => handleOpen("name")}
                >
                  Change
                </button>
              </div>
            </div>

          
            <div className="field-group">
              <div className="field-row">
                <div style={{ flex: 1 }}>
                  <label className="field-label">Email</label>
                  <div className="field-value">{userProfile.email}</div>
                </div>
                <button
                  className="change-btn"
                  onClick={() => handleOpen("email")}
                >
                  Change
                </button>
              </div>
            </div>

           
            <div className="field-group">
              <div className="field-row">
                <div style={{ flex: 1 }}>
                  <label className="field-label">Password</label>
                  <div className="field-value">{userProfile.password}</div>
                </div>
                <button
                  className="change-btn"
                  onClick={() => handleOpen("password")}
                >
                  Change
                </button>
              </div>
            </div>

            
            <div className="field-group">
              <div className="field-row">
                <div style={{ flex: 1 }}>
                  <label className="field-label">Address</label>
                  <div className="field-value">{userProfile.address}</div>
                </div>
                <button
                  className="change-btn"
                  onClick={() => handleOpen("address")}
                >
                  Change
                </button>
              </div>
            </div>
            
            <div className="field-group">
              <div className="field-row">
                <div style={{ flex: 1 }}>
                  <label className="field-label">Date of Birth</label>
                  <div className="field-value">{userProfile.dateOfBirth}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

     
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
