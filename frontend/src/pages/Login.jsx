import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Link,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { Email, Visibility, VisibilityOff } from "@mui/icons-material";
import FlightIcon from "../assets/flight.svg"
import { loginUser } from "../redux/slices/authSlice";
import { useDispatch, useSelector } from "react-redux";

export default function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated, loading, error } = useSelector(state => state.auth);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });

  // Navigate after successful login
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login Data:", formData);
    dispatch(loginUser(formData));
    // Don't navigate immediately - let Redux handle the success
  };

    return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "#f8f9fa",
        padding: 2,
      }}
    >
      <Card
        sx={{
          width: 380,
          padding: 3,
          borderRadius: "12px",
          textAlign: "center",
          border: "1px solid #e0e0e0",
          backgroundColor: "#fff",
        }}
      >
        <CardContent>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              marginBottom: 2,
            }}
          >
            <Box
              sx={{
                width: 40,
                height: 40,
                backgroundColor: "#1976d2",
                borderRadius: "75%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                color: "white",
                fontWeight: "bold",
                fontSize: "20px",
                marginTop: 2,
             
              }}
        
            >
             <img src={FlightIcon} alt="Flight Icon" />
            </Box>
          </Box>

          <Typography
            variant="h6"
            sx={{ fontWeight: "bold", marginBottom: 1 }}
          >
            Log In to Journey Booking Platform
          </Typography>

           <Typography
             variant="body2"
             sx={{ color: "gray", marginBottom: 3 }}
           >
             Welcome ! Please enter your credentials to continue.
           </Typography>

           {error && (
             <Typography
               variant="body2"
               sx={{ 
                 color: "error.main", 
                 marginBottom: 2, 
                 textAlign: "center",
                 backgroundColor: "#ffebee",
                 padding: 1,
                 borderRadius: 1
               }}
             >
               {error}
             </Typography>
           )}

           <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Email"
              name="email"
              placeholder="you@example.com"
              variant="outlined"
              value={formData.email}
              onChange={handleChange}
              sx={{ marginBottom: 2 }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <Email />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              fullWidth
              label="Password"
              name="password"
              placeholder="Enter your password"
              type={showPassword ? "text" : "password"}
              variant="outlined"
              value={formData.password}
              onChange={handleChange}
              sx={{ marginBottom: 1 }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={togglePasswordVisibility} edge="end">
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                marginBottom: 2,
              }}
            >
              <Link href="/forgot-password" underline="hover" sx={{ fontSize: "14px" }}>
                Forgot password?
              </Link>
            </Box>

             <Button
               fullWidth
               variant="contained"
               disabled={loading}
               size="large"
               sx={{
                 backgroundColor: "#1976d2",
                 textTransform: "none",
                 paddingY: 1,
                 fontSize: "16px",
                 fontWeight: "bold",
                 marginBottom: 2,
                 "&:hover": { backgroundColor: "#1565c0" },
               }}
               type="submit"
             >
               {loading ? "Logging In..." : "Log In"}
             </Button>
          </form>

          {/* Sign Up Link */}
          <Typography variant="body2">
            Don’t have an account?{" "}
            <Link href="/signup" underline="hover" sx={{ fontWeight: "bold" }}>
              Sign Up
            </Link>
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
