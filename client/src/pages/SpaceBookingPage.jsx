
import { useState } from 'react';

function SpaceBookingPage() {
  const [formData, setFormData] = useState({
    space: '',
    date: '',
    startTime: '',
    endTime: '',
  });

  const [message, setMessage] = useState('');

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    setMessage('Your booking details have been captured.');
    console.log('Booking details:', formData);
  }

  return (
    <div className="auth-page">
      <h1>Book a study space</h1>
      <p>Select a space and choose your preferred time.</p>

      <form onSubmit={handleSubmit} className="auth-form">
        <label>Choose a space</label>
        <select
          name="space"
          value={formData.space}
          onChange={handleChange}
          required
        >
          <option value="">Select a space</option>
          <option value="study-room-1">Study Room 1</option>
          <option value="study-room-2">Study Room 2</option>
          <option value="meeting-room">Meeting Room</option>
        </select>

        <label>Date</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          min={new Date().toISOString().split('T')[0]}
          required
        />

        <label>Start time</label>
        <input
          type="time"
          name="startTime"
          value={formData.startTime}
          onChange={handleChange}
          required
        />

        <label>End time</label>
        <input
          type="time"
          name="endTime"
          value={formData.endTime}
          onChange={handleChange}
          required
        />

        {message && <p>{message}</p>}

        <button type="submit">Submit booking</button>
      </form>
    </div>
  );
}

export default SpaceBookingPage;
