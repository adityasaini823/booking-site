import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Card,
  InputAdornment,
} from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import FlightIcon from "../../assets/flight.svg"

export default function HeroFilter({ onSearch }) {
  const [filters, setFilters] = useState({
    from: "",
    to: "",
    date: "",
  });

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearch = () => {
    if (onSearch) onSearch(filters);
  };

  return (
    <Box
      sx={{
        backgroundColor: "#f3f7ff",
        py: 6,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Heading */}
      <Typography
        variant="h4"
        sx={{ fontWeight: "bold", textAlign: "center", mb: 1 }}
      >
        Find Your Next Journey
      </Typography>

      <Typography
        variant="h6"
        sx={{ textAlign: "center", color: "text.secondary", mb: 4 }}
      >
        Discover best seats and book with ease
      </Typography>

      {/* Search Card */}
      <Card
        sx={{
          display: "flex",
          gap: 2,
          alignItems: "center",
          p: 2,
          borderRadius: "16px",
          backgroundColor: "#fff",
          width: "90%",
          maxWidth: "850px",
          flexWrap: { xs: "wrap", md: "nowrap" },
          justifyContent: "center",
        }}
      >
        {/* From Input */}
        <TextField
          name="from"
          label="From"
          placeholder="Departure Location"
          value={filters.from}
          onChange={handleChange}
          variant="outlined"
          fullWidth
          InputProps={{
            endAdornment: (
              <InputAdornment position="start">
                <LocationOnIcon color="primary" />
              </InputAdornment>
            ),
          }}
        />

        {/* To Input */}
        <TextField
          name="to"
          label="To"
          placeholder="Arrival Location"
          value={filters.to}
          onChange={handleChange}
          variant="outlined"
          fullWidth
          InputProps={{
            endAdornment: (
              <InputAdornment position="start">
                <LocationOnIcon color="primary" />
              </InputAdornment>
            ),
          }}
        />

        {/* Date Input */}
        <TextField
          name="date"
          label="Date"
          type="date"
          value={filters.date}
          onChange={handleChange}
          variant="outlined"
          fullWidth
          InputLabelProps={{
            shrink: true,
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <CalendarMonthIcon color="primary" />
              </InputAdornment>
            ),
          }}
        />

        {/* Search Button */}
        <Button
          variant="contained"
          size="large"
          sx={{
            backgroundColor: "#1976d2",
            textTransform: "none",
            fontWeight: "bold",
            px: 3,
            height: "56px",
            "&:hover": {
              backgroundColor: "#1565c0",
            },
          }}
          onClick={handleSearch}
        >
          Search Trips
        </Button>
      </Card>
    </Box>
  );
}
