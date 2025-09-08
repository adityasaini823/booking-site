import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Provider } from 'react-redux';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './theme';
import { store } from './redux/store';
import { UserProvider } from './context/UserContext';
import { ToastProvider } from './context/ToastContext';
import ProtectedRoute from "./components/ProtectedRoute";
import Navigation from "./components/Navigation";

// Public Pages
import HomePage from "./pages/HomePage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgetPassword from "./pages/ForgetPassword";

// User Pages
import BookTrip from "./pages/BookTrip";
import MyBookings from "./pages/MyBookings";
import Profile from "./pages/Profile";
import UserDetails from "./pages/UserDetails";
import ConfirmBooking from "./pages/ConfirmBooking";
import TicketGenerated from "./pages/TicketGenerated";

// Admin Pages
import AdminPanel from "./pages/AdminPanel";

export default function App() {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <UserProvider>
          <ToastProvider>
            <Router>
              <Navigation />
              <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgetPassword />} />

        <Route path="/booktrip/:id" element={
            <ProtectedRoute roles={["user", "admin"]}>
              <BookTrip />
            </ProtectedRoute>
          }
        />
        <Route path="/confirmbooking" element={
            <ProtectedRoute roles={["user", "admin"]}>
              <ConfirmBooking />
            </ProtectedRoute>
          }
        />
        <Route path="/my-bookings" element={
            <ProtectedRoute roles={["user", "admin"]}>
              <MyBookings />
            </ProtectedRoute>
          }
        />
        <Route path="/profile" element={
            <ProtectedRoute roles={["user", "admin"]}>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route path="/user-details" element={
            <ProtectedRoute roles={["user"]}>
              <UserDetails />
            </ProtectedRoute>
          }
        />
        <Route path="/ticket-generated" element={
            <ProtectedRoute roles={["user", "admin"]}>
              <TicketGenerated />
            </ProtectedRoute>
          }
        />

        <Route path="/admin" element={
            <ProtectedRoute roles={["admin"]}>
              <AdminPanel />
            </ProtectedRoute>
          }
        />
              </Routes>
            </Router>
          </ToastProvider>
        </UserProvider>
      </ThemeProvider>
    </Provider>
  );
}
