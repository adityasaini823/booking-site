import React from "react";
import {
  Box,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Chip,
  Rating,
  Divider,
} from "@mui/material";
import EventSeatIcon from "@mui/icons-material/EventSeat";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import { useNavigate } from "react-router-dom";

const trips = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?w=800&q=80",
    title: "Atlanta → Miami",
    duration: "2h 5min",
    seats: 15,
    date: "Dec 20, 2024",
    price: 129,
    originalPrice: null,
    discount: null,
    reviews: 156,
    tag: "Popular",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?w=800&q=80",
    title: "Chicago → Los Angeles",
    duration: "5h 45min",
    seats: 8,
    date: "Dec 18, 2024",
    price: 156,
    reviews: 89,
    tag: null,
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=80",
    title: "New York → Boston",
    duration: "4h 30min",
    seats: 12,
    date: "Dec 15, 2024",
    price: 48,
    reviews: 124,
    tag: "Popular",
  },
];

export default function Trips() {
  const navigate = useNavigate();
  return (
    <Box
      sx={{
        backgroundColor: "#f8f9ff",
        py: 6,
        px: { xs: 2, md: 6 },
        textAlign: "center",
      }}
    >
      {/* Section Heading */}
      <Typography variant="h4" fontWeight="bold" mb={1}>
        Available Trips
      </Typography>
      <Typography variant="body1" color="text.secondary" mb={4}>
        Choose from our carefully selected destinations and enjoy a comfortable
        journey.
      </Typography>

      {/* Trips Grid */}
      <Grid container spacing={3} justifyContent="center">
        {trips.map((trip) => (
          <Grid item xs={12} sm={6} md={4} key={trip.id}>
            <Card
              sx={{
                boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
                borderRadius: "16px",
                overflow: "hidden",
                transition: "transform 0.3s ease",
                "&:hover": { transform: "translateY(-5px)" },
              }}
            >
              {/* Image */}
              <CardMedia
                component="img"
                height="160"
                image={trip.image}
                alt={trip.title}
                sx={{ objectFit: "cover" }}
              />

              {/* Content */}
              <CardContent>
                {/* Reviews */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 1,
                  }}
                >
                  <Rating value={5} readOnly size="small" />
                  <Typography variant="body2" color="text.secondary">
                    ({trip.reviews} reviews)
                  </Typography>
                </Box>

                {/* Title */}
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  {trip.title}
                </Typography>

                {/* Duration, Seats, Date */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    mb: 1.5,
                    color: "text.secondary",
                    fontSize: "14px",
                  }}
                >
                  <AccessTimeIcon fontSize="small" /> {trip.duration}
                  <EventSeatIcon fontSize="small" /> {trip.seats} seats
                  <CalendarMonthIcon fontSize="small" /> {trip.date}
                </Box>

                <Divider sx={{ mb: 2 }} />

                {/* Price + Discount */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 2,
                  }}
                >
                  <Box>
                    <Typography variant="h6" fontWeight="bold" color="primary">
                      ${trip.price}
                    </Typography>
                    {trip.originalPrice && (
                      <Typography
                        variant="body2"
                        sx={{
                          textDecoration: "line-through",
                          color: "gray",
                          fontSize: "14px",
                        }}
                      >
                        ${trip.originalPrice}
                      </Typography>
                    )}
                  </Box>

                  {/* Discount Badge */}
                  {trip.discount && (
                    <Chip
                      label={trip.discount}
                      color="success"
                      sx={{ fontWeight: "bold" }}
                    />
                  )}
                </Box>

                {/* Book Now Button */}
                <Button
                  fullWidth
                  onClick={() => navigate(`/booktrip/${trip.id}`, { state: { trip } })}
                  variant="contained"
                  size="large"
                  sx={{
                    backgroundColor: "#1976d2",
                    textTransform: "none",
                    fontWeight: "bold",
                    py: 1,
                    "&:hover": {
                      backgroundColor: "#1565c0",
                    },
                  }}
                >
                  Book Now
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
