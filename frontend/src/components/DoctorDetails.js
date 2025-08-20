import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function DoctorDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const doctor = location.state?.doctor;

  // If no doctor was passed (user accessed directly), redirect back
  if (!doctor) {
    return (
      <div className="container mt-5 text-center">
        <h4>Doctor not found.</h4>
        <button className="btn btn-secondary mt-3" onClick={() => navigate('/doctors')}>
          Back to Doctor List
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="card mx-auto shadow" style={{ maxWidth: '600px' }}>
        <img
          src={doctor.image}
          alt={doctor.name}
          className="card-img-top img-fluid"
          style={{ height: '300px', objectFit: 'contain' }}
        />
        <div className="card-body">
          <h3 className="card-title text-primary">{doctor.name}</h3>
          <p><strong>Department:</strong> {doctor.department}</p>
          <p><strong>Qualification:</strong> {doctor.qualification}</p>
          <p><strong>Experience:</strong> {doctor.experience} years</p>
        </div>
        <div className="card-footer d-flex justify-content-between">
          <button className="btn btn-success" onClick={() => navigate('/book-appointment', { state: { doctor } })}>
            Book Appointment
          </button>
          <button className="btn btn-secondary" onClick={() => navigate('/doctors')}>
            Back to Doctor List
          </button>
        </div>
      </div>
    </div>
  );
}

export default DoctorDetails;
