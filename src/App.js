import React from 'react';
import BookingForm from './components/BookingForm';

function App() {
  const handleBooking = (data) => {
    console.log('Booking Data:', data);
    alert('Booking confirmed!');
  };

  return (
    <div>
      <h1>Little Lemon Booking</h1>
      <BookingForm onSubmit={handleBooking} />
    </div>
  );
}

export default App;
