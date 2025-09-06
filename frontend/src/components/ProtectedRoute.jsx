import React from 'react';

export default function ProtectedRoute({ children, roles }) {
  // For now, just render children without authentication check
  // TODO: Add authentication logic later
  return children;
}