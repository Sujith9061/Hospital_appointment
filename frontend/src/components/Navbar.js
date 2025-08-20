import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    const confirmLogout = window.confirm('Are you sure you want to logout?');
    if (confirmLogout) {
      localStorage.removeItem('user');
      navigate('/');
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-lg">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center" to="/about-us">
          <img
            src="https://i.pinimg.com/736x/bc/13/13/bc13133e2d0b09632bf7d1aeec5b621a.jpg"
            alt="Logo"
            width="110"
            height="110"
            className="d-inline-block align-top mr-2"
          />
          <strong>SALVATORE HOSPITAL</strong>
        </Link>

        {/* Toggle for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-toggle="collapse"
          data-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar links */}
        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav ml-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/home"><strong>Home</strong></Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/doctors"><strong>Doctors</strong></Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/profile"><strong>Profile</strong></Link>
            </li>
            <li className="nav-item">
              <button
                className="btn btn-outline-danger ml-lg-3 mt-2 mt-lg-0"
                onClick={handleLogout}
              >
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
