import React, { useState } from 'react';
import './BookingForm.css';


function BookingForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    time: '',
    guests: 1,
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.date) newErrors.date = "Date is required";
    if (!formData.time) newErrors.time = "Time is required";
    if (formData.guests < 1) newErrors.guests = "At least one guest";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} aria-label="Booking Form">
      <label htmlFor="name">Name:</label>
      <input id="name" type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
      {errors.name && <span role="alert">{errors.name}</span>}

      <label htmlFor="date">Date:</label>
      <input id="date" type="date" value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} />
      {errors.date && <span role="alert">{errors.date}</span>}

      <label htmlFor="time">Time:</label>
      <input id="time" type="time" value={formData.time} onChange={e => setFormData({ ...formData, time: e.target.value })} />
      {errors.time && <span role="alert">{errors.time}</span>}

      <label htmlFor="guests">Number of Guests:</label>
      <input id="guests" type="number" min="1" value={formData.guests} onChange={e => setFormData({ ...formData, guests: parseInt(e.target.value) })} />
      {errors.guests && <span role="alert">{errors.guests}</span>}

      <button type="submit">Book</button>
    </form>
  );
}

export default BookingForm;
