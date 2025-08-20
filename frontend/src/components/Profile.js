import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
  const token = localStorage.getItem('token'); // Same key as in DoctorListing

  if (!token) {
    console.warn("No token found");
    return;
  }

  axios.get('http://127.0.0.1:8000/api/profile/', {
    headers: {
      Authorization: `Token ${token}`,  // ✅ Change this line
    },
  })
  .then(response => {
    setUser(response.data);
  })
  .catch(error => {
    console.error('Error fetching profile:', error);
  });
}, []);

  const handleEdit = () => {
    navigate('/edit-profile', { state: { user } });
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <div className="row">
          <div className="col-md-3 text-center">
            <img
              src={`http://127.0.0.1:8000${user.image}`}
              alt="User"
              className="img-fluid rounded-circle mb-3"
            />
          </div>
          <div className="col-md-9">
            <h4>{user.name}</h4>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>DOB:</strong> {user.Dob}</p>
            <p><strong>Phone:</strong> {user.phone_number}</p>
            <p><strong>Age:</strong> {user.age}</p>
            <p><strong>Gender:</strong> {user.gender}</p>
            <p><strong>Address:</strong> {user.address}</p>

            <div className="mt-4">
              <Link to="/appointments" className="btn btn-info me-2">My Appointments</Link>
              <Link to="/change-password" className="btn btn-warning me-2">Change Password</Link>
              <button onClick={handleEdit} className="btn btn-primary">Edit Profile</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
