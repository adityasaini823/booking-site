import React, { useEffect, useState } from 'react';
import { Box, Typography, IconButton } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import CloseIcon from '@mui/icons-material/Close';

const Toast = ({ message, type = 'success', onClose, duration = 4000 }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 300); // Wait for animation to complete
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  const getToastStyles = () => {
    const baseStyles = {
      position: 'fixed',
      top: '20px',
      right: '20px',
      zIndex: 9999,
      minWidth: '300px',
      maxWidth: '400px',
      padding: '16px',
      borderRadius: '8px',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      transform: isVisible ? 'translateX(0)' : 'translateX(100%)',
      opacity: isVisible ? 1 : 0,
      transition: 'all 0.3s ease-in-out',
      cursor: 'pointer',
    };

    if (type === 'success') {
      return {
        ...baseStyles,
        backgroundColor: '#4caf50',
        color: 'white',
      };
    } else if (type === 'error') {
      return {
        ...baseStyles,
        backgroundColor: '#f44336',
        color: 'white',
      };
    } else if (type === 'warning') {
      return {
        ...baseStyles,
        backgroundColor: '#ff9800',
        color: 'white',
      };
    } else {
      return {
        ...baseStyles,
        backgroundColor: '#2196f3',
        color: 'white',
      };
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircleIcon sx={{ fontSize: 24 }} />;
      case 'error':
        return <ErrorIcon sx={{ fontSize: 24 }} />;
      case 'warning':
        return <ErrorIcon sx={{ fontSize: 24 }} />;
      default:
        return <CheckCircleIcon sx={{ fontSize: 24 }} />;
    }
  };

  return (
    <Box sx={getToastStyles()} onClick={handleClose}>
      {getIcon()}
      <Typography variant="body2" sx={{ flex: 1, fontWeight: 500 }}>
        {message}
      </Typography>
      <IconButton
        size="small"
        onClick={handleClose}
        sx={{ 
          color: 'white',
          padding: '4px',
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
          }
        }}
      >
        <CloseIcon sx={{ fontSize: 18 }} />
      </IconButton>
    </Box>
  );
};

export default Toast;
