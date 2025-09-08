import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function ForgetPassword() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  
  const [formData, setFormData] = useState({
    email: "",
    newPassword: "",
    confirmPassword: "",
    userId: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(""); 
  };

  const handleEmailVerification = async (e) => {
    e.preventDefault();
    
    if (!formData.email) {
      setError("Please enter your email address");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await axios.post("http://localhost:5000/api/auth/verify-email", {
        email: formData.email
      });

      if (response.data.success) {
        setFormData(prev => ({ ...prev, userId: response.data.userId }));
        setSuccess("Email verified! Please enter your new password.");
        setStep(2);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to verify email. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordReset = async (e) => {
    e.preventDefault();
    
    if (!formData.newPassword || !formData.confirmPassword) {
      setError("Please fill in all password fields");
      return;
    }

    if (formData.newPassword.length < 6) {
      setError("Password must be at least 6 characters long");
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await axios.post("http://localhost:5000/api/auth/reset-password", {
        userId: formData.userId,
        newPassword: formData.newPassword
      });

      if (response.data.success) {
        setSuccess("Password reset successfully! Redirecting to login...");
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to reset password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const goBackToEmail = () => {
    setStep(1);
    setError("");
    setSuccess("");
    setFormData(prev => ({ ...prev, newPassword: "", confirmPassword: "", userId: "" }));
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

          .forget-password-container {
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            font-family: "Montserrat", sans-serif;
            padding: 20px;
          }

          .forget-password-card {
            background: white;
            padding: 40px;
            border-radius: 16px;
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
            border-radius: 1px solid black;
            width: 100%;
            max-width: 450px;
            text-align: center;
          }

          .logo-container {
            margin-bottom: 30px;
          }

          .logo {
            width: 60px;
            height: 60px;
            background: #1976d2;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 20px;
            color: white;
            font-size: 24px;
            font-weight: bold;
          }

          .title {
            font-size: 28px;
            font-weight: 600;
            color: #2c3e50;
            margin-bottom: 10px;
          }

          .subtitle {
            font-size: 16px;
            color: #7f8c8d;
            margin-bottom: 30px;
            line-height: 1.5;
          }

          .step-indicator {
            display: flex;
            justify-content: center;
            margin-bottom: 30px;
          }

          .step {
            width: 30px;
            height: 30px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 10px;
            font-weight: bold;
            font-size: 14px;
          }

          .step.active {
            background: #1976d2;
            color: white;
          }

          .step.inactive {
            background: #e0e0e0;
            color: #999;
          }

          .step.completed {
            background: #4caf50;
            color: white;
          }

          .step-line {
            width: 40px;
            height: 2px;
            background: #e0e0e0;
            margin-top: 14px;
          }

          .step-line.completed {
            background: #4caf50;
          }

          .form-group {
            margin-bottom: 20px;
            text-align: left;
          }

          .form-label {
            display: block;
            font-size: 14px;
            font-weight: 500;
            color: #2c3e50;
            margin-bottom: 8px;
          }

          .form-input {
            width: 100%;
            padding: 12px 16px;
            border: 2px solid #e0e0e0;
            border-radius: 8px;
            font-size: 16px;
            transition: all 0.3s ease;
            outline: none;
          }

          .form-input:focus {
            border-color: #1976d2;
            box-shadow: 0 0 0 3px rgba(25, 118, 210, 0.1);
            border-radius: 1px solid black;

          }

          .form-input.error {
            border-color: #f44336;
          }

          .error-message {
            background: #ffebee;
            color: #c62828;
            padding: 12px;
            border-radius: 8px;
            margin-bottom: 20px;
            font-size: 14px;
            border-left: 4px solid #f44336;
          }

          .success-message {
            background: #e8f5e8;
            color: #2e7d32;
            padding: 12px;
            border-radius: 8px;
            margin-bottom: 20px;
            font-size: 14px;
            border-left: 4px solid #4caf50;
          }

          .submit-btn {
            width: 100%;
            padding: 14px;
            background: #1976d2;
            color: white;
            border: none;
            border-radius: 8px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
          }

          .submit-btn:hover:not(:disabled) {
            background: #1565c0;
            transform: translateY(-2px);
            border-radius: 1px solid black;
            box-shadow: 0 5px 15px rgba(25, 118, 210, 0.3);
          }

          .submit-btn:disabled {
            background: #bdbdbd;
            cursor: not-allowed;
            transform: none;
            box-shadow: none;
          }

          .back-btn {
            background: transparent;
            color: #1976d2;
            border: 2px solid #1976d2;
            padding: 0px 20px;
            border-radius: 8px;
            font-size: 14px;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.3s ease;
            margin-right: 10px;
            height: 46px;
          }

          .back-btn:hover {
            background: #1976d2;
            color: white;
          }

          .login-link {
            color: #1976d2;
            text-decoration: none;
            font-weight: 500;
            transition: color 0.3s ease;
          }

          .login-link:hover {
            color: #1565c0;
            text-decoration: underline;
          }

          .footer-text {
            font-size: 14px;
            color: #7f8c8d;
            margin-top: 20px;
          }

          @media (max-width: 480px) {
            .forget-password-card {
              padding: 30px 20px;
            }

            .title {
              font-size: 24px;
            }

            .subtitle {
              font-size: 14px;
            }
          }
        `}
      </style>

      <div className="forget-password-container">
        <div className="forget-password-card">
          <div className="logo-container">
            <div className="logo">🔒</div>
            <h1 className="title">
              {step === 1 ? "Forgot Password?" : "Reset Password"}
            </h1>
            <p className="subtitle">
              {step === 1 
                ? "Enter your email address and we'll help you reset your password."
                : "Enter your new password below."
              }
            </p>
          </div>

         
          <div className="step-indicator">
            <div className={`step ${step >= 1 ? 'active' : 'inactive'}`}>1</div>
            <div className={`step-line ${step > 1 ? 'completed' : ''}`}></div>
            <div className={`step ${step === 2 ? 'active' : step > 2 ? 'completed' : 'inactive'}`}>2</div>
          </div>

        
          {error && <div className="error-message">{error}</div>}
          
         
          {success && <div className="success-message">{success}</div>}

          
          {step === 1 && (
            <form onSubmit={handleEmailVerification}>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  name="email"
                  className={`form-input ${error ? 'error' : ''}`}
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <button 
                type="submit" 
                className="submit-btn"
                disabled={loading}
              >
                {loading ? "Verifying..." : "Verify Email"}
              </button>
            </form>
          )}

          
          {step === 2 && (
            <form onSubmit={handlePasswordReset}>
              <div className="form-group">
                <label className="form-label">New Password</label>
                <input
                  type="password"
                  name="newPassword"
                  className={`form-input ${error ? 'error' : ''}`}
                  placeholder="Enter new password"
                  value={formData.newPassword}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Confirm New Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  className={`form-input ${error ? 'error' : ''}`}
                  placeholder="Confirm new password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>

              <div style={{ display: "flex",gap: "10px",justifyContent: "center",alignItems: "center"}}>
                <button 
                  type="button" 
                  className="back-btn"
                  onClick={goBackToEmail}
                >
                  Back
                </button>
                <button 
                  type="submit" 
                  className="submit-btn"
                  disabled={loading}
                  style={{ flex: 1 }}
                >
                  {loading ? "Resetting..." : "Reset Password"}
                </button>
              </div>
            </form>
          )}

          <div className="footer-text">
            Remember your password?{" "}
            <a href="/login" className="login-link">
              Back to Login
            </a>
          </div>
        </div>
      </div>
    </>
  );
}