import React from 'react';

function AboutUs() {
  return (
    <div className="container mt-5">
      <div className="text-center mb-4">
        <h2>Salvatore Hospital</h2>
        <p className="text-muted">Caring for Life – Every Step of the Way</p>
      </div>

      <div className="row align-items-center mb-5">
        <div className="col-md-6">
          <img
            src="https://www.irishcollection.com/media/com_hikashop/upload/thumbnails/360x300f/Italian/S/Salvatore-Crest-Coat-of-Arms.jpg"
            alt="Hospital"
            className="img-fluid rounded shadow h-50 w-50"
          />
        </div>
        <div className="col-md-6">
          <h4>Who We Are</h4>
          <p>
            Salvatore Hospital is a leading healthcare institution dedicated to providing quality
            and compassionate care. With modern facilities, experienced medical professionals,
            and a commitment to patient wellbeing, we have earned the trust of thousands of families.
          </p>
          <p>
            Our hospital is equipped with state-of-the-art technology and staffed with highly skilled
            doctors, nurses, and technicians across all major specialties.
          </p>
        </div>
      </div>

      <div className="row mb-5">
        <div className="col-md-4 text-center">
          <h5>24/7 Emergency</h5>
          <p>Round-the-clock emergency services with advanced trauma care.</p>
        </div>
        <div className="col-md-4 text-center">
          <h5>Experienced Doctors</h5>
          <p>Specialists across cardiology, neurology, pediatrics, orthopedics, and more.</p>
        </div>
        <div className="col-md-4 text-center">
          <h5>Modern Facilities</h5>
          <p>Equipped with advanced diagnostic labs and surgical suites.</p>
        </div>
      </div>

      <div className="text-center">
        <p className="text-muted">Thank you for trusting Salvatore Hospital with your health.</p>
      </div>
    </div>
  );
}

export default AboutUs;
