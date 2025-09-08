import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { useToast } from "../context/ToastContext";
import userApi from "../api/userApi";

export default function ConfirmBooking() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useUser();
  const { showSuccess, showError } = useToast();
  const bookingState = location.state;
  console.log(bookingState);
  const tripId = bookingState.tripData._id;
  bookingState.tripId = tripId;
  bookingState.userId = user?._id;
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    paymentMethod: "card",
    cardNumber: "",
    cardholderName: "",
    expiryDate: "",
    cvv: "",
  });

  const [bookingData, setBookingData] = useState({
    route: "Loading...",
    date: "Loading...",
    time: "Loading...",
    transport: "Flight",
    seats: "Loading...",
    totalFare: "Loading...",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        fullName: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
      }));
    }

    if (bookingState) {
      const { tripData, selectedSeats, totalPrice } = bookingState;

      setBookingData({
        route: `${tripData.from} → ${tripData.to}`,
        date: tripData.departureDate
          ? new Date(tripData.departureDate).toLocaleDateString()
          : tripData.date,
        time: tripData.departureTime || tripData.time,
        transport: "Flight",
        seats: selectedSeats.join(", "),
        totalFare: `$${totalPrice.toFixed(2)}`,
      });
    }
  }, [user, bookingState]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let formattedValue = value;

    if (name === "cardNumber") {
      formattedValue = value.replace(/\D/g, "").slice(0, 12);
    } else if (name === "expiryDate") {
      formattedValue = value.replace(/\D/g, "");
      if (formattedValue.length >= 2) {
        formattedValue =
          formattedValue.slice(0, 2) + "/" + formattedValue.slice(2, 4);
      }
      formattedValue = formattedValue.slice(0, 5);
    } else if (name === "cvv") {
      formattedValue = value.replace(/\D/g, "").slice(0, 3);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: formattedValue,
    }));
  };

  const handlePaymentMethodChange = (method) => {
    setFormData((prev) => ({
      ...prev,
      paymentMethod: method,
    }));
  };

  const handleCompletePayment = async () => {
    try {
      setLoading(true);
      setError(null);

      // Validate required fields
      if (!formData.fullName || !formData.email || !formData.phone) {
        showError("Please fill in all required personal details");
        return;
      }

      if (formData.paymentMethod === "card") {
        if (
          !formData.cardNumber ||
          !formData.cardholderName ||
          !formData.expiryDate ||
          !formData.cvv
        ) {
          showError("Please fill in all card details");
          return;
        }

        if (formData.cardNumber.length !== 12) {
          showError("Card number must be exactly 12 digits");
          return;
        }

        if (
          formData.expiryDate.length !== 5 ||
          !formData.expiryDate.includes("/")
        ) {
          showError("Expiry date must be in MM/YY format");
          return;
        }

        const [month, year] = formData.expiryDate.split("/");
        if (parseInt(month) < 1 || parseInt(month) > 12) {
          showError("Invalid expiry month");
          return;
        }

        if (formData.cvv.length !== 3) {
          showError("CVV must be exactly 3 digits");
          return;
        }
      }

      // Prepare booking data for API
      const bookingPayload = {
        tripId: bookingState.tripId,
        passengerDetails: {
          name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
        },
        selectedSeats: bookingState.selectedSeats,
        totalPrice: bookingState.totalPrice,
        paymentMethod: formData.paymentMethod,
        paymentDetails: {
          cardNumber: formData.cardNumber,
          cardholderName: formData.cardholderName,
          expiryDate: formData.expiryDate,
          cvv: formData.cvv,
        },
        bookingDate: new Date().toISOString(),
        status: "confirmed",
      };

      console.log("Creating booking:", bookingPayload);

      // Create booking via API
      const response = await userApi.createBooking(bookingPayload);

      if (response.success) {
        console.log("Booking created successfully:", response.data);
        showSuccess(
          "Booking confirmed successfully! Redirecting to your ticket..."
        );

        // Navigate to ticket generated page with booking data
        navigate("/ticket-generated", {
          state: {
            booking: response.data,
            tripData: bookingState.tripData,
            passengerDetails: formData,
          },
        });
      } else {
        throw new Error(response.message || "Failed to create booking");
      }
    } catch (err) {
      console.error("Booking error:", err);
      setError(err.message || "Failed to complete booking. Please try again.");
      showError(err.message || "Failed to complete booking. Please try again.");
    } finally {
      setLoading(false);
    }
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

          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
            background-color: #f5f7fa;
          }

          .checkout-container {
            max-width: 1000px;
            margin: 20px auto;
            background: white;
            border: 2px solid #2196f3;
            border-radius: 8px;
            padding: 32px;
          }

          .checkout-header {
            font-size: 24px;
            font-weight: 600;
            color: #333;
            margin-bottom: 32px;
          }

          .checkout-content {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 40px;
          }

          .section {
            background: #fafbfc;
            padding: 24px;
            border-radius: 8px;
          }

          .section-title {
            font-size: 18px;
            font-weight: 600;
            color: #333;
            margin-bottom: 8px;
          }

          .section-subtitle {
            font-size: 14px;
            color: #666;
            margin-bottom: 24px;
          }

          .form-group {
            margin-bottom: 20px;
          }

          .form-label {
            display: block;
            font-size: 14px;
            font-weight: 500;
            color: #333;
            margin-bottom: 8px;
          }

          .form-input {
            width: 100%;
            padding: 12px 16px;
            border: 1px solid #e0e0e0;
            border-radius: 6px;
            font-size: 14px;
            background: white;
            transition: border-color 0.2s ease;
          }

          .form-input:focus {
            outline: none;
            border-color: #2196f3;
          }

          .form-input::placeholder {
            color: #bbb;
          }

          .payment-methods {
            margin-bottom: 24px;
          }

          .payment-option {
            display: flex;
            align-items: center;
            padding: 16px;
            border: 1px solid #e0e0e0;
            border-radius: 6px;
            margin-bottom: 12px;
            cursor: pointer;
            transition: all 0.2s ease;
            background: white;
          }

          .payment-option:hover {
            border-color: #2196f3;
            background: #f8fbff;
          }

          .payment-option.selected {
            border-color: #2196f3;
            background: #e3f2fd;
          }

          .payment-option input[type="radio"] {
            margin-right: 12px;
            accent-color: #2196f3;
          }

          .payment-icon {
            width: 24px;
            height: 24px;
            margin-right: 12px;
            fill: #2196f3;
          }

          .card-row {
            display: grid;
            grid-template-columns: 1fr 100px;
            gap: 12px;
          }

          .booking-summary {
            background: white;
          }

          .flight-banner {
            background: #2c3e50;
            border-radius: 8px;
            padding: 40px;
            text-align: center;
            margin-bottom: 24px;
          }

          .flight-icon {
            width: 48px;
            height: 48px;
            fill: white;
            margin: 0 auto;
          }

          .booking-details {
            padding: 0 8px;
          }

          .detail-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 12px 0;
            border-bottom: 1px solid #f0f0f0;
          }

          .detail-row:last-child {
            border-bottom: none;
          }

          .detail-label {
            display: flex;
            align-items: center;
            color: #666;
            font-size: 14px;
          }

          .detail-icon {
            width: 16px;
            height: 16px;
            fill: #2196f3;
            margin-right: 8px;
          }

          .detail-value {
            color: #333;
            font-weight: 500;
            font-size: 14px;
          }

          .total-fare {
            padding: 20px 0 24px 0;
            border-top: 2px solid #f0f0f0;
            margin-top: 16px;
          }

          .total-label {
            font-size: 16px;
            font-weight: 600;
            color: #333;
          }

          .total-amount {
            font-size: 24px;
            font-weight: 700;
            color: #2196f3;
          }

          .complete-payment-btn {
            width: 100%;
            background: #2196f3;
            color: white;
            border: none;
            padding: 16px;
            border-radius: 8px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: background-color 0.2s ease;
          }

          .complete-payment-btn:hover {
            background: #1976d2;
          }

          .complete-payment-btn:active {
            background: #1565c0;
          }

          @media (max-width: 768px) {
            .checkout-container {
              margin: 10px;
              padding: 20px;
            }

            .checkout-content {
              grid-template-columns: 1fr;
              gap: 24px;
            }

            .card-row {
              grid-template-columns: 1fr;
            }
          }
        `}
      </style>

      <div className="checkout-container">
        <h1 className="checkout-header">Checkout & Payment</h1>

        {error && (
          <div
            style={{
              background: "#ffebee",
              color: "#c62828",
              padding: "12px",
              borderRadius: "4px",
              marginBottom: "20px",
              border: "1px solid #ffcdd2",
            }}
          >
            {error}
          </div>
        )}

        <div className="checkout-content">
          {/* Your Information Section */}
          <div className="section">
            <h2 className="section-title">Your Information</h2>
            <p className="section-subtitle">
              Please provide your contact details for this booking
            </p>

            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                name="fullName"
                className="form-input"
                placeholder="Your Name"
                value={formData.fullName}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                name="email"
                className="form-input"
                placeholder="Your Email Address"
                value={formData.email}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input
                type="tel"
                name="phone"
                className="form-input"
                placeholder="Your Phone Number"
                value={formData.phone}
                onChange={handleInputChange}
              />
            </div>

            {/* Payment Method Section */}
            <h3 className="section-title" style={{ marginTop: "32px" }}>
              Payment Method
            </h3>

            <div className="payment-methods">
              <div
                className={`payment-option ${
                  formData.paymentMethod === "card" ? "selected" : ""
                }`}
                onClick={() => handlePaymentMethodChange("card")}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  checked={formData.paymentMethod === "card"}
                  onChange={() => handlePaymentMethodChange("card")}
                />
                <svg className="payment-icon" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z" />
                </svg>
                Credit or Debit Card
              </div>

              <div
                className={`payment-option ${
                  formData.paymentMethod === "wallet" ? "selected" : ""
                }`}
                onClick={() => handlePaymentMethodChange("wallet")}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="wallet"
                  checked={formData.paymentMethod === "wallet"}
                  onChange={() => handlePaymentMethodChange("wallet")}
                />
                <svg className="payment-icon" viewBox="0 0 24 24">
                  <path d="M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
                </svg>
                Digital Wallet (e.g. PayPal, Apple Pay)
              </div>
            </div>

            {/* Card Details (shown only when card is selected) */}
            {formData.paymentMethod === "card" && (
              <>
                <div className="form-group">
                  <label className="form-label">Card Number</label>
                  <input
                    type="text"
                    name="cardNumber"
                    className="form-input"
                    placeholder="•••• •••• •••• ••••"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Cardholder Name</label>
                  <input
                    type="text"
                    name="cardholderName"
                    className="form-input"
                    placeholder="Name"
                    value={formData.cardholderName}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="card-row">
                  <div className="form-group">
                    <label className="form-label">Expiry Date</label>
                    <input
                      type="text"
                      name="expiryDate"
                      className="form-input"
                      placeholder="MM/YY"
                      value={formData.expiryDate}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">CVV</label>
                    <input
                      type="text"
                      name="cvv"
                      className="form-input"
                      placeholder="•••"
                      value={formData.cvv}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Booking Summary Section */}
          <div className="section booking-summary">
            <h2 className="section-title">Booking Summary</h2>

            <div className="flight-banner">
              <svg className="flight-icon" viewBox="0 0 24 24">
                <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
              </svg>
            </div>

            <div className="booking-details">
              <div className="detail-row">
                <div className="detail-label">
                  <svg className="detail-icon" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                  Route:
                </div>
                <div className="detail-value">{bookingData.route}</div>
              </div>

              <div className="detail-row">
                <div className="detail-label">
                  <svg className="detail-icon" viewBox="0 0 24 24">
                    <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" />
                  </svg>
                  Date:
                </div>
                <div className="detail-value">{bookingData.date}</div>
              </div>

              <div className="detail-row">
                <div className="detail-label">
                  <svg className="detail-icon" viewBox="0 0 24 24">
                    <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" />
                    <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                  </svg>
                  Time:
                </div>
                <div className="detail-value">{bookingData.time}</div>
              </div>

              <div className="detail-row">
                <div className="detail-label">
                  <svg className="detail-icon" viewBox="0 0 24 24">
                    <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                  </svg>
                  Transport:
                </div>
                <div className="detail-value">{bookingData.transport}</div>
              </div>

              <div className="detail-row">
                <div className="detail-label">
                  <svg className="detail-icon" viewBox="0 0 24 24">
                    <path d="M4 18v3h3v-3h10v3h3v-6H4z" />
                    <path d="M20 10V7c0-1.1-.9-2-2-2H6c-1.1 0-2 .9-2 2v3c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2z" />
                  </svg>
                  Seats:
                </div>
                <div className="detail-value">{bookingData.seats}</div>
              </div>

              <div className="detail-row total-fare">
                <div className="total-label">Total Fare:</div>
                <div className="total-amount">{bookingData.totalFare}</div>
              </div>
            </div>

            <button
              className="complete-payment-btn"
              onClick={handleCompletePayment}
              disabled={loading}
              style={{
                opacity: loading ? 0.7 : 1,
                cursor: loading ? "not-allowed" : "pointer",
              }}
            >
              {loading ? "Processing..." : "Complete Payment"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
