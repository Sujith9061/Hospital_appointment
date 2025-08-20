import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Signup from './components/Signup';
import Login from './components/Login';
import LandingPage from './components/LandingPage';
import DoctorListing from './components/DoctorListing';
import DoctorDetails from './components/DoctorDetails';
import BookAppointment from './components/BookAppointment';
import Profile from './components/Profile';
import Appointments from './components/Appointments';
import ChangePassword from './components/ChangePassword';
import AboutUs from './components/AboutUs';
import Home from './components/Home';
import Navbar from './components/Navbar'; // Import your Navbar
import EditProfile from './components/EditProfile';

// Wrapper to handle layout logic
function Layout({ children }) {
  const location = useLocation();
  const hideNavbarPaths = ['/', '/login', '/signup'];

  return (
    <>
      {!hideNavbarPaths.includes(location.pathname) && <Navbar />}
      {children}
    </>
  );
}

function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')));

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/doctors" element={<DoctorListing />} />
          <Route path="/doctor-details" element={<DoctorDetails />} />
          <Route path="/book-appointment" element={<BookAppointment />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/change-password" element={<ChangePassword />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/home" element={<Home />} />
          <Route path="/edit-profile" element={<EditProfile />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
