// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// function Appointments() {
//   const navigate = useNavigate();

//   const today = new Date().toISOString().split('T')[0];

//   const [appointments, setAppointments] = useState([
//     { id: 1, doctor: 'Dr. Stephen Strange', department: 'Cardiology', date: '2025-07-28', time: '10:00 AM - 11:00 AM' },
//     { id: 2, doctor: 'Dr. Victor Van Doom', department: 'Neurology', date: '2025-07-10', time: '2:00 PM - 3:00 PM' },
//   ]);

//   const isUpcoming = (date) => date >= today;

//   const handleCancel = (id) => {
//     if (window.confirm('Are you sure you want to cancel this appointment?')) {
//       setAppointments((prev) => prev.filter((appt) => appt.id !== id));
//     }
//   };

//   return (
//     <div className="container mt-5">
//       <h3 className="mb-4">My Appointments</h3>
//       {appointments.length === 0 ? (
//         <p>No appointments found.</p>
//       ) : (
//         appointments.map((appt) => (
//           <div key={appt.id} className="card p-3 mb-3">
//             <h5>{appt.doctor} ({appt.department})</h5>
//             <p>Date: {appt.date}</p>
//             <p>Time: {appt.time}</p>
//             {isUpcoming(appt.date) && (
//               <button
//                 className="btn btn-sm btn-danger"
//                 onClick={() => handleCancel(appt.id)}
//               >
//                 Cancel Appointment
//               </button>
//             )}
//           </div>
//         ))
//       )}
//       <button className="btn btn-secondary mt-3" onClick={() => navigate('/profile')}>
//         Back to Profile
//       </button>
//     </div>
//   );
// }

// export default Appointments;

//----------------------------------------------------------------------------------------------------

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Appointments() {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const today = new Date().toISOString().split('T')[0];

  const isUpcoming = (date) => date >= today;

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));

    if (!user || !user.token) {
      alert('Please log in first');
      navigate('/login');
      return;
    }

    fetch('http://127.0.0.1:8000/api/appointment_history/', {
      headers: {
        Authorization: `Token ${user.token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setAppointments(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching appointments:', err);
        setLoading(false);
        alert('Failed to load appointments');
      });
  }, [navigate]);

  const handleCancel = (id, apptDate) => {
    const user = JSON.parse(localStorage.getItem('user'));

    if (!user || !user.token) {
      alert('Please log in first');
      navigate('/login');
      return;
    }

    if (new Date(apptDate) < new Date()) {
      alert('Past appointments cannot be cancelled.');
      return;
    }

    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      fetch(`http://127.0.0.1:8000/api/appointment_detail/${id}/`, {
        method: 'DELETE',
        headers: {
          Authorization: `Token ${user.token}`,
        },
      })
        .then((res) => {
          if (res.status === 204) {
            setAppointments((prev) => prev.filter((appt) => appt.id !== id));
          } else {
            res.json().then(data => alert(data.error || 'Failed to cancel appointment'));
          }
        })
        .catch((err) => {
          console.error('Cancel error:', err);
          alert('Server error while cancelling');
        });
    }
  };

  return (
    <div className="container mt-5">
      <h3 className="mb-4">My Appointments</h3>

      {loading ? (
        <p>Loading...</p>
      ) : appointments.length === 0 ? (
        <p>No appointments found.</p>
      ) : (
        appointments.map((appt) => (
          <div key={appt.id} className="card p-3 mb-3">
            <h5>{appt.doctor_name}</h5>
            <p>Date: {appt.date}</p>
            <p>Time: {appt.time}</p>
            {isUpcoming(appt.date) && (
              <button
                className="btn btn-sm btn-danger"
                onClick={() => handleCancel(appt.id, appt.date)}
              >
                Cancel Appointment
              </button>
            )}
          </div>
        ))
      )}

      <button className="btn btn-secondary mt-3" onClick={() => navigate('/profile')}>
        Back to Profile
      </button>
    </div>
  );
}

export default Appointments;
