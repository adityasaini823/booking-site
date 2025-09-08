import React from "react";
import { useNavigate, NavLink } from "react-router-dom";
import { useAppDispatch } from "../redux/hooks";
import { logout } from "../redux/slices/authSlice";
import { useUser } from "../context/UserContext";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import { styled } from "@mui/material/styles";
import Avatar from '@mui/material/Avatar';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import FlightIcon from "../assets/flight.svg"
const NavLinkStyled = styled(NavLink)(({ theme }) => ({
  color: "black",
  textDecoration: "none",
  margin: "0 20px",
  fontSize: "16px",
  fontWeight: 500,
  position: "relative",
  "&.active": {
    color: "#1976d2",
    fontWeight: "bold",
  },
  "&::after": {
    content: '""',
    position: "absolute",
    bottom: -4,
    left: 0,
    width: 0,
    height: 2,
    backgroundColor: "#1976d2",
    transition: "width 0.3s ease",
  },
  "&.active::after": {
    width: "100%",
  },
}));

export default function Navigation() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user, isAuthenticated } = useUser();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleLogin = () => {
    navigate("/login");
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{ backgroundColor: "white" }}>
        <Toolbar>
          <Box sx={{display: "flex", alignItems: "center", justifyContent: "center", gap: 2}}>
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
              }}
            >
             <img src={FlightIcon}  />
            </Box>
            <Typography
            variant="h6"
            component="div"
            sx={{
              flexGrow: 0,
              fontWeight: "bold",
              color: "black",
              cursor: "pointer",
            }}
            onClick={() => navigate("/")}
          >
            Argo
          </Typography>    
                </Box>
        

          
          {/* //menus here */}
          <Box sx={{ flexGrow: 1, display: "flex", justifyContent: "center" }}>
            <NavLinkStyled to="/" end>
              Home
            </NavLinkStyled>
            <NavLinkStyled to="/my-bookings">
              My Bookings
            </NavLinkStyled>
            <NavLinkStyled to="/profile">Profile</NavLinkStyled>
            {user?.role === "admin" && (
              <NavLinkStyled to="/admin">Admin</NavLinkStyled>
            )}
          </Box>
        {/* Avatar */}
        
          {isAuthenticated ? (
            <>
           <Avatar
           alt="Profile"
           aria-controls={open ? 'basic-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={handleClick}
           src={user?.avatar||"https://randomuser.me/api/portraits/men/32.jpg"}
           sx={{ width: 24, height: 24 }}
         />
         <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          list: {
            'aria-labelledby': 'basic-button',
          },
        }}
      >
        <MenuItem onClick={handleLogout}>Logout</MenuItem>
      </Menu>
      </>
          ) : (
            <Button
              color="inherit"
              onClick={handleLogin}
              sx={{ color: "black", fontWeight: 500 }}
            >
              Login
            </Button>
          )}
        </Toolbar>
      </AppBar>
    </Box>
  );
}
