import React from "react";
import { Box, Grid, Typography, Link, IconButton } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";

export default function Footer() {
  return (
    <Box
      sx={{
        backgroundColor: "#fff",
        borderTop: "1px solid #e0e0e0",
        padding: "40px 80px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      {/* Top Section */}
      <Grid container spacing={4} justifyContent="space-between" sx={{ maxWidth: "1200px" }}>
        {/* Company */}
        <Grid item xs={12} sm={4} md={3}>
          <Typography variant="h6" sx={{ fontWeight: "bold", marginBottom: "12px" }}>
            Company
          </Typography>
          <Box>
            <Link href="#" underline="none" color="text.secondary" display="block" mb={1}>
              About Us
            </Link>
            <Link href="#" underline="none" color="text.secondary" display="block" mb={1}>
              Careers
            </Link>
            <Link href="#" underline="none" color="text.secondary" display="block">
              Contact
            </Link>
          </Box>
        </Grid>

        {/* Resources */}
        <Grid item xs={12} sm={4} md={3}>
          <Typography variant="h6" sx={{ fontWeight: "bold", marginBottom: "12px" }}>
            Resources
          </Typography>
          <Box>
            <Link href="#" underline="none" color="text.secondary" display="block" mb={1}>
              Help Center
            </Link>
            <Link href="#" underline="none" color="text.secondary" display="block" mb={1}>
              Safety
            </Link>
            <Link href="#" underline="none" color="text.secondary" display="block">
              Guidelines
            </Link>
          </Box>
        </Grid>

        {/* Legal */}
        <Grid item xs={12} sm={4} md={3}>
          <Typography variant="h6" sx={{ fontWeight: "bold", marginBottom: "12px" }}>
            Legal
          </Typography>
          <Box>
            <Link href="#" underline="none" color="text.secondary" display="block" mb={1}>
              Privacy Policy
            </Link>
            <Link href="#" underline="none" color="text.secondary" display="block">
              Terms of Service
            </Link>
          </Box>
        </Grid>

        {/* Social Icons */}
        <Grid item xs={12} sm={12} md={3}>
          <Box sx={{ display: "flex", justifyContent: { xs: "flex-start", md: "flex-end" }, gap: 1 }}>
            <IconButton color="inherit" size="small">
              <FacebookIcon sx={{ color: "#555" }} />
            </IconButton>
            <IconButton color="inherit" size="small">
              <LinkedInIcon sx={{ color: "#555" }} />
            </IconButton>
            <IconButton color="inherit" size="small">
              <InstagramIcon sx={{ color: "#555" }} />
            </IconButton>
            <IconButton color="inherit" size="small">
              <TwitterIcon sx={{ color: "#555" }} />
            </IconButton>
          </Box>
        </Grid>
      </Grid>

      {/* Bottom Section */}
      <Box
        sx={{
          width: "100%",
          textAlign: "center",
          borderTop: "1px solid #e0e0e0",
          marginTop: "30px",
          paddingTop: "15px",
        }}
      >
        <Typography variant="body2" color="text.secondary">
          © {new Date().getFullYear()} Argo. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
}
