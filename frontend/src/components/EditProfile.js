import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function EditProfile() {
  const location = useLocation();
  const navigate = useNavigate();
  const userData = location.state?.user;

  const [name, setName] = useState(userData?.name || '');
  const [email, setEmail] = useState(userData?.email || '');
  const [phone_number, setPhoneNumber] = useState(userData?.phone_number || '');
  const [address, setAddress] = useState(userData?.address || '');
  const [dob, setDob] = useState(userData?.Dob || '');
  const [gender, setGender] = useState(userData?.gender || '');
  const [age, setAge] = useState(userData?.age || '');
  const [image, setImage] = useState(null);

  const handleSave = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem('token');
    if (!token) {
      alert('Not authenticated');
      return;
    }

    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('phone_number', phone_number);
    formData.append('address', address);
    formData.append('Dob', dob);
    formData.append('gender', gender);
    formData.append('age', age);
    if (image) {
      formData.append('image', image);
    }

    try {
      const response = await fetch('http://127.0.0.1:8000/api/profile/', {
        method: 'PUT',
        headers: {
          Authorization: `Token ${token}`,
        },
        body: formData
      });

      if (response.ok) {
        alert('Profile updated successfully!');
        navigate('/profile');
      } else {
        const data = await response.json();
        console.error("Error response:", data);
        alert('Failed to update profile.');
      }
    } catch (err) {
      console.error('Save error:', err);
      alert('Something went wrong!');
    }
  };

  if (!userData) {
    return (
      <div className="container mt-5 text-center">
        <h4>No user data to edit.</h4>
        <button className="btn btn-secondary mt-3" onClick={() => navigate('/profile')}>
          Back to Profile
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-5" style={{ maxWidth: '700px' }}>
      <div className="card shadow">
        <div className="card-header bg-warning text-dark">
          <h4>Edit Profile</h4>
        </div>
        <div className="card-body">
          <form onSubmit={handleSave}>
            <div className="form-group">
              <label>Name</label>
              <input type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input type="tel" className="form-control" value={phone_number} onChange={(e) => setPhoneNumber(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Address</label>
              <input type="text" className="form-control" value={address} onChange={(e) => setAddress(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Date of Birth</label>
              <input type="date" className="form-control" value={dob} onChange={(e) => setDob(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Gender</label>
              <select className="form-control" value={gender} onChange={(e) => setGender(e.target.value)}>
                <option value="">Select</option>
                <option value="M">Male</option>
                <option value="F">Female</option>
                <option value="O">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Age</label>
              <input type="number" className="form-control" value={age} onChange={(e) => setAge(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Profile Image</label>
              <input type="file" className="form-control" onChange={(e) => setImage(e.target.files[0])} />
            </div>

            <button type="submit" className="btn btn-success mt-3 mr-2">Save Changes</button>
            <button type="button" className="btn btn-secondary mt-3 ml-2" onClick={() => navigate('/profile')}>Cancel</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EditProfile;
