import React, { useState, useEffect } from "react";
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
  CircularProgress,
  Alert,
} from "@mui/material";
import EventSeatIcon from "@mui/icons-material/EventSeat";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import { useNavigate } from "react-router-dom";
import userApi from "../../api/userApi";
import { useUser } from "../../context/UserContext";
import img1 from "../../assets/travel1.jpg";
import img2 from "../../assets/trvel2.jpg";
import img3 from "../../assets/travel3.jpg";




// Random images for trips
const tripImages = [
  img1,
  img2,
  img3
];

// Debug: Log the images to make sure they're imported correctly
console.log('Trip images imported:', tripImages);

const randomImageLinks = [
  "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=600&fit=crop",
];

const getRandomImageLink = () => {
  return randomImageLinks[Math.floor(Math.random() * randomImageLinks.length)];
};

const calculateDuration = (departureTime, arrivalTime) => {
  if (!departureTime || !arrivalTime) return "N/A";
  
  const depTime = new Date(`2000-01-01T${departureTime}`);
  const arrTime = new Date(`2000-01-01T${arrivalTime}`);
  
  // Handle overnight trips
  if (arrTime < depTime) {
    arrTime.setDate(arrTime.getDate() + 1);
  }
  
  const diffMs = arrTime - depTime;
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
  
  return `${diffHours}h ${diffMinutes}min`;
};

// Function to format date
const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
};

export default function Trips({ filters = { from: "", to: "", date: "" }, onClearFilters }) {
  const navigate = useNavigate();
  const { isAuthenticated } = useUser();
  const [allTrips, setAllTrips] = useState([]);
  const [filteredTrips, setFilteredTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const filterTrips = (trips, filters) => {
    if (!filters || (!filters.from && !filters.to && !filters.date)) {
      return trips; 
    }

    return trips.filter(trip => {
      const matchesFrom = !filters.from || 
        trip.originalTrip.from.toLowerCase().includes(filters.from.toLowerCase());
      
      const matchesTo = !filters.to || 
        trip.originalTrip.to.toLowerCase().includes(filters.to.toLowerCase());
      
      const matchesDate = !filters.date || 
        trip.originalTrip.departureDate === filters.date;
      
      return matchesFrom && matchesTo && matchesDate;
    });
  };

  
  const fetchTrips = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('Fetching trips for home page...');
      const response = await userApi.getAllTrips();
      
      if (response.success && response.data) {
        const transformedTrips = response.data.map(trip => ({
          id: trip._id || trip.id,
          title: `${trip.from} → ${trip.to}`,
          duration: calculateDuration(trip.departureTime, trip.arrivalTime),
          seats: trip.availableSeats || 0,
          date: formatDate(trip.departureDate),
          price: trip.price || 0,
          reviews: Math.floor(Math.random() * 200) + 50, 
          tag: trip.availableSeats > 10 ? "Available" : trip.availableSeats > 0 ? "Limited" : "Full",
         
          originalTrip: trip
        }));
        
        setAllTrips(transformedTrips);
        console.log('All trips loaded:', transformedTrips);
      } else {
        throw new Error('Invalid response format from server');
      }
    } catch (err) {
      console.error('Error fetching trips:', err);
      setError(err.message || 'Failed to load trips');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    
    fetchTrips();
  }, []);

  useEffect(() => {
    console.log('Filters changed:', filters);
    const filtered = filterTrips(allTrips, filters);
    setFilteredTrips(filtered);
    console.log('Filtered trips:', filtered);
  }, [filters, allTrips]);

  if (loading) {
    return (
      <Box
        sx={{
          backgroundColor: "#f8f9ff",
          py: 6,
          px: { xs: 2, md: 6 },
          textAlign: "center",
        }}
      >
        <Typography variant="h4" fontWeight="bold" mb={1}>
          Available Trips
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 4 }}>
          <CircularProgress />
          <Typography variant="body1" sx={{ ml: 2 }}>
            Loading trips...
          </Typography>
        </Box>
      </Box>
    );
  }

  if (error) {
    return (
      <Box
        sx={{
          backgroundColor: "#f8f9ff",
          py: 6,
          px: { xs: 2, md: 6 },
          textAlign: "center",
        }}
      >
        <Typography variant="h4" fontWeight="bold" mb={1}>
          Available Trips
        </Typography>
        <Alert severity="error" sx={{ maxWidth: 600, mx: 'auto', mb: 2 }}>
          {error}
        </Alert>
        <Button variant="contained" onClick={fetchTrips}>
          Try Again
        </Button>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        backgroundColor: "#f8f9ff",
        py: 6,
        px: { xs: 2, md: 6 },
        textAlign: "center",
      }}
    >
      <Typography variant="h4" fontWeight="bold" mb={1}>
        {filteredTrips.length > 0 ? `${filteredTrips.length} Trip${filteredTrips.length !== 1 ? 's' : ''} Found` : 'Available Trips'}
      </Typography>
      <Typography variant="body1" color="text.secondary" mb={2}>
        {filters.from || filters.to || filters.date ? 
          `Showing results for ${filters.from ? `from ${filters.from}` : ''} ${filters.to ? `to ${filters.to}` : ''} ${filters.date ? `on ${new Date(filters.date).toLocaleDateString()}` : ''}` :
          'Choose from our carefully selected destinations and enjoy a comfortable journey.'
        }
      </Typography>
      
     
      {(filters.from || filters.to || filters.date) && (
        <Box mb={4}>
          <Button
            variant="outlined"
            size="small"
            onClick={onClearFilters}
            sx={{
              textTransform: 'none',
              borderColor: '#1976d2',
              color: '#1976d2',
              '&:hover': {
                borderColor: '#1565c0',
                backgroundColor: 'rgba(25, 118, 210, 0.04)'
              }
            }}
          >
            Clear Filters
          </Button>
        </Box>
      )}

      <Grid container spacing={3} justifyContent="center">
        {filteredTrips.length === 0 ? (
          <Grid item xs={12}>
            <Typography variant="h6" color="text.secondary">
              {allTrips.length === 0 
                ? "No trips available at the moment. Check back later!"
                : "No trips found matching your search criteria. Try adjusting your filters."
              }
            </Typography>
          </Grid>
        ) : (
          filteredTrips.map((trip) => (
            <Grid item xs={12} sm={6} md={4} key={trip.id}>
            <Card
              sx={{
                borderRadius: "16px",
                overflow: "hidden",
                transition: "transform 0.3s ease",
                "&:hover": { transform: "translateY(-5px)" },
              }}
            >
              <CardMedia
                component="img"
                height="160"
                image={getRandomImageLink()||"https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress"}
                alt="card image"
                sx={{ objectFit: "cover" }}
              />

              <CardContent>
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

                  {/* Availability Badge */}
                  {trip.tag && (
                    <Chip
                      label={trip.tag}
                      color={trip.tag === "Available" ? "success" : trip.tag === "Limited" ? "warning" : "error"}
                      sx={{ fontWeight: "bold" }}
                    />
                  )}
                </Box>

                <Button
                  fullWidth
                  onClick={isAuthenticated ? () => navigate(`/booktrip/${trip.id}`, { state: { trip: trip.originalTrip } }) : () => navigate("/login")}
                  variant="contained"
                  size="large"
                  disabled={trip.seats === 0}
                  sx={{
                    backgroundColor: trip.seats === 0 ? "#ccc" : "#1976d2",
                    textTransform: "none",
                    fontWeight: "bold",
                    py: 1,
                    "&:hover": {
                      backgroundColor: trip.seats === 0 ? "#ccc" : "#1565c0",
                    },
                  }}
                >
                  {trip.seats === 0 ? "Sold Out" : "Book Now"}
                </Button>
              </CardContent>
            </Card>
          </Grid>
          ))
        )}
      </Grid>
    </Box>
  );
}
