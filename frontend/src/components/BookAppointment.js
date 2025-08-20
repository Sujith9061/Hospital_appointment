import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function BookAppointment() {
  const location = useLocation();
  const navigate = useNavigate();
  const { doctor, appointment } = location.state || {};

  const selectedDoctor = doctor || appointment?.doctor;

  const [appointmentDate, setAppointmentDate] = useState(appointment?.date || '');
  const [time, setTime] = useState(appointment?.time || '');

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!appointmentDate || !time) {
      alert('Please select both date and time');
      return;
    }

    const user = JSON.parse(localStorage.getItem('user'));
    if (!user || !user.token) {
      alert('You must be logged in');
      navigate('/login');
      return;
    }

    const payload = {
      doctor: selectedDoctor.id,
      date: appointmentDate,
      time: time,  // ✅ Correct field name
    };

    try {
      const response = await fetch('http://127.0.0.1:8000/api/book_appointment/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Token ${user.token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        alert(`Appointment booked with ${selectedDoctor.name} on ${appointmentDate} at ${time}`);
        navigate('/profile');
      } else {
        alert(data.error || 'Failed to book appointment');
      }

    } catch (error) {
      console.error('Booking error:', error);
      alert('Server error. Please try again later.');
    }
  };

  if (!selectedDoctor) {
    return (
      <div className="container mt-5 text-center">
        <h4>No doctor selected.</h4>
        <button className="btn btn-secondary mt-3" onClick={() => navigate('/doctors')}>
          Back to Doctor List
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-5" style={{ maxWidth: '600px' }}>
      <div className="card shadow">
        <div className="card-header bg-primary text-white">
          <h4>{appointment ? 'Edit Appointment' : 'Book Appointment'}</h4>
        </div>
        <div className="card-body">
          <form onSubmit={handleBooking}>
            <div className="form-group">
              <label>Doctor Name</label>
              <input
                type="text"
                className="form-control"
                value={selectedDoctor.name}
                readOnly
              />
            </div>

            <div className="form-group">
              <label>Appointment Date</label>
              <input
                type="date"
                className="form-control"
                value={appointmentDate}
                onChange={(e) => setAppointmentDate(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Time Slot</label>
              <select
                className="form-control"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              >
                <option value="">Select a time</option>
                <option value="10:00:00">10:00 AM - 11:00 AM</option>
                <option value="11:00:00">11:00 AM - 12:00 PM</option>
                <option value="14:00:00">2:00 PM - 3:00 PM</option>
                <option value="15:00:00">3:00 PM - 4:00 PM</option>
              </select>
            </div>

            <button type="submit" className="btn btn-success mt-3 mr-2">
              {appointment ? 'Update Appointment' : 'Book Appointment'}
            </button>
            <button
              type="button"
              className="btn btn-secondary mt-3 ml-2"
              onClick={() => navigate('/doctors')}
            >
              Back to Doctor List
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default BookAppointment;
