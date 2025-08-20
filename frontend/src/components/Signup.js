import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Signup() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setMessage('Passwords do not match.');
      return;
    }

    try {
      const response = await axios.post('http://127.0.0.1:8000/api/signup/', {
        name: formData.name,
        email: formData.email,
        password: formData.password
      });

      localStorage.setItem('user', JSON.stringify(response.data));
      setMessage('Signup successful!');
      navigate('/home');

    } catch (error) {
      if (error.response && error.response.data) {
        setMessage(error.response.data.error || 'Signup failed.');
      } else {
        setMessage('Server error.');
      }
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center mt-5">
      <div className="card p-4 shadow" style={{ width: "500px" }}>
        <h2 className="text-center text-success mb-4">Create an Account</h2>
        {message && <div className="alert alert-info">{message}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group mb-3">
            <label>Name</label>
            <input className="form-control" name="name" value={formData.name} onChange={handleChange} required />
          </div>

          <div className="form-group mb-3">
            <label>Email</label>
            <input className="form-control" type="email" name="email" value={formData.email} onChange={handleChange} required />
          </div>

          <div className="form-group mb-3">
            <label>Password</label>
            <input className="form-control" type="password" name="password" value={formData.password} onChange={handleChange} required />
          </div>

          <div className="form-group mb-3">
            <label>Confirm Password</label>
            <input className="form-control" type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required />
          </div>

          <button type="submit" className="btn btn-success btn-block w-100 mt-3">Sign Up</button>

          <div className="text-center mt-3">
            Have an account? <Link to="/login">Login</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Signup;
