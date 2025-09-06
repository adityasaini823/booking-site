import React from 'react';
import BookingCard from '../components/BookingCard';

export default function MyBookings() {
  return (
    <>
    <style>
      {`
        .container {
          padding: 10px 40px;
        }
      `}
    </style>
    <div className="container">
      <BookingCard />
    </div>
    </>
  );
}