import React from 'react';
import { useNavigate } from 'react-router-dom';

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="container-fluid vh-100 d-flex align-items-center justify-content-center">
      <div className="row w-100">
        {/* Left Column - Content */}
        <div className="col-md-8 d-flex flex-column justify-content-center align-items-start p-5">
          <h1 className="display-4 mb-3 text-primary font-weight-bold">
            Welcome to <span className="text-dark">Salvatore Hospital</span>
          </h1>
          <p className="lead text-muted mb-4">
            Your health, our priority. Trusted care and expert doctors at your service.
          </p>

          <div>
            <button className="btn btn-primary mr-3 mb-2" onClick={() => navigate('/login')}>
              Login
            </button>
            <button className="btn btn-outline-primary mr-3 mb-2" onClick={() => navigate('/signup')}>
              Sign Up
            </button>

          </div>
        </div>

        {/* Right Column - Image */}
        <div className="col-md-4 d-none d-md-block p-0">
          <img
            src="https://cdn-icons-gif.flaticon.com/16060/16060034.gif"
            alt="Hospital background"
            className="img-fluid h-70 w-70"
            style={{ objectFit: 'cover' }}
          />
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
