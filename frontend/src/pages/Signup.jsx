import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../redux/slices/authSlice";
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

export default function Signup() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated, loading, error } = useSelector(state => state.auth);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({name: "", email: "", password: "",confirmPassword: "" });

  // Navigate after successful registration
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match!");
      return;
    }

    // Remove confirmPassword from data
    const { confirmPassword, ...userData } = formData;
    
    console.log("Signup Data:", userData);
    dispatch(registerUser(userData));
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
                borderRadius: "50%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                color: "white",
                fontWeight: "bold",
                fontSize: "20px",
              }}
            >
              ✈️
            </Box>
          </Box>

          <Typography
            variant="h6"
            sx={{ fontWeight: "bold", marginBottom: 1 }}
          >
            Create Your Account
          </Typography>

           <Typography
             variant="body2"
             sx={{ color: "gray", marginBottom: 3 }}
           >
            Join us today and get started
           </Typography>

           <form onSubmit={handleSubmit}>
           <TextField
              fullWidth
              label="Full Name"
              name="name"
              placeholder="Enter your Name"
              type="text"
              variant="outlined"
              value={formData.name}
              onChange={handleChange}
              sx={{ marginBottom: 1 }}
            />
            <TextField
              fullWidth
              label="Email"
              name="email"
              placeholder="you@example.com"
              variant="outlined"
              value={formData.email}
              onChange={handleChange}
              sx={{ marginBottom: 2 }}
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
            />

            <TextField
              fullWidth
              label="Password"
              name="confirmPassword"
              placeholder="Enter your confirm password"
              type={showPassword ? "text" : "password"}
              variant="outlined"
              value={formData.confirmPassword}
              onChange={handleChange}
              sx={{ marginBottom: 1 }}
            />

            {/* <Box
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                marginBottom: 2,
              }}
            >
              <Link href="#" underline="hover" sx={{ fontSize: "14px" }}>
                Forgot password?
              </Link>
            </Box> */}

             <Button
               fullWidth
               variant="contained"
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
               Sign Up
             </Button>
          </form>

          {/* Sign Up Link */}
          <Typography variant="body2">
            Already have an account?{" "}
            <Link href="/login" underline="hover" sx={{ fontWeight: "bold" }}>
              Log In
            </Link>
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
