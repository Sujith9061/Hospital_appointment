// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// function ChangePassword() {
//   const [oldPwd, setOldPwd] = useState('');
//   const [newPwd, setNewPwd] = useState('');
//   const [confirmPwd, setConfirmPwd] = useState('');
//   const navigate = useNavigate();

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (newPwd !== confirmPwd) {
//       alert('Passwords do not match!');
//       return;
//     }
//     alert('Password changed successfully!');
//     navigate('/profile');
//   };

//   return (
//     <div className="container mt-5">
//       <h3 className="mb-4">Change Password</h3>
//       <form onSubmit={handleSubmit} className="card p-4">
//         <div className="form-group mb-3">
//           <label>Old Password</label>
//           <input type="password" className="form-control" value={oldPwd} onChange={(e) => setOldPwd(e.target.value)} required />
//         </div>
//         <div className="form-group mb-3">
//           <label>New Password</label>
//           <input type="password" className="form-control" value={newPwd} onChange={(e) => setNewPwd(e.target.value)} required />
//         </div>
//         <div className="form-group mb-3">
//           <label>Confirm New Password</label>
//           <input type="password" className="form-control" value={confirmPwd} onChange={(e) => setConfirmPwd(e.target.value)} required />
//         </div>
//         <button type="submit" className="btn btn-success">Change Password</button>
//         <button type="button" className="btn btn-secondary ms-2" onClick={() => navigate('/profile')}>Back</button>
//       </form>
//     </div>
//   );
// }

// export default ChangePassword;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function ChangePassword() {
  const [oldPwd, setOldPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (newPwd !== confirmPwd) {
      setError('New passwords do not match!');
      return;
    }

    const token = localStorage.getItem('token');

    if (!token) {
      setError('User is not authenticated.');
      return;
    }

    try {
      const response = await axios.post(
        'http://127.0.0.1:8000/api/change_password/',
        {
          old_password: oldPwd,
          new_password: newPwd,
        },
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        }
      );

      alert('Password changed successfully!');
      navigate('/profile');
    } catch (error) {
      if (error.response && error.response.data) {
        const errMsg = error.response.data.detail || 'Something went wrong.';
        setError(errMsg);
      } else {
        setError('Error connecting to server.');
      }
    }
  };

  return (
    <div className="container mt-5">
      <h3 className="mb-4">Change Password</h3>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleSubmit} className="card p-4">
        <div className="form-group mb-3">
          <label>Old Password</label>
          <input
            type="password"
            className="form-control"
            value={oldPwd}
            onChange={(e) => setOldPwd(e.target.value)}
            required
          />
        </div>
        <div className="form-group mb-3">
          <label>New Password</label>
          <input
            type="password"
            className="form-control"
            value={newPwd}
            onChange={(e) => setNewPwd(e.target.value)}
            required
          />
        </div>
        <div className="form-group mb-3">
          <label>Confirm New Password</label>
          <input
            type="password"
            className="form-control"
            value={confirmPwd}
            onChange={(e) => setConfirmPwd(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-success">Change Password</button>
        <button
          type="button"
          className="btn btn-secondary ms-2"
          onClick={() => navigate('/profile')}
        >
          Back
        </button>
      </form>
    </div>
  );
}

export default ChangePassword;
