import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function DoctorListing() {
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token'); // Get token from localStorage

    if (!token) {
      console.warn("No token found, redirecting to login...");
      navigate('/login');  // Redirect if not logged in
      return;
    }

    axios.get('http://127.0.0.1:8000/api/list_doctors/', {
      headers: {
        Authorization: `Token ${token}`
      }
    })
      .then(res => {
        console.log("Doctor API response:", res.data);
        setDoctors(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching doctors:", err);
        setLoading(false);
      });
  }, [navigate]);

  const handleViewDoctor = (doctor) => {
    navigate('/doctor-details', { state: { doctor } });
  };

  const handleBookAppointment = (doctor) => {
    navigate('/book-appointment', { state: { doctor } });
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center text-info mb-4">Our Doctors</h2>

      {loading ? (
        <p className="text-center">Loading doctors...</p>
      ) : (
        <div className="row">
          {doctors.length === 0 ? (
            <p className="text-center text-danger w-100">No doctors available.</p>
          ) : (
            doctors.map((doctor) => (
              <div className="col-md-4 mb-4" key={doctor.id}>
                <div className="card h-100 shadow-sm">
                  <div className="text-center" style={{ height: '220px', overflow: 'hidden' }}>
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="img-fluid rounded"
                      style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                    />
                  </div>
                  <div className="card-body">
                    <h5 className="card-title text-primary">{doctor.name}</h5>
                    <p className="card-text"><strong>Department:</strong> {doctor.department}</p>
                  </div>
                  <div className="card-footer d-flex justify-content-between">
                    <button
                      className="btn btn-outline-info btn-sm"
                      onClick={() => handleViewDoctor(doctor)}
                    >
                      View Doctor
                    </button>
                    <button
                      className="btn btn-outline-success btn-sm"
                      onClick={() => handleBookAppointment(doctor)}
                    >
                      Book Appointment
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default DoctorListing;

