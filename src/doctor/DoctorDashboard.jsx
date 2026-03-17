import React, { use, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { doctorService } from '../services.js/doctorService';

function DoctorDashboard() {
    const user = localStorage.getItem('user');
    const parsedUser = JSON.parse(user);
    const navigate = useNavigate();
    const [queue, setQueue] = useState([]);
    const [loading, setLoading] = useState(true);
        const [error, setError] = useState(null);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    }

    const fetchQueue = async () => {
            try{
                setLoading(true);
                const response = await doctorService.getQueue();
                if(!response.error) {
                    setQueue(response.data);
                }
                else {
                    setError(response.message);
                }
            } catch (err) {
                setError('Failed to fetch quque');
                console.log(err);
            } finally {
                setLoading(false);
            }
        }

        useEffect (() => {
                fetchQueue();
            }, []);

        if (loading) return <div>Loading users...</div>;
    if (error) return <div>Error: {error}</div>;

  return (
    <div>
        <nav className="navbar navbar-expand-lg bg-success">
  <div className="container-fluid">
    <Link to={'/doctor'} className='text-decoration-none text-white fs-3'>Clinic Queue</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item text-warning fs-5 ms-5">
          {parsedUser.clinicName}
        </li>
        <li className="nav-item text-warning fs-5 ms-5">
          {parsedUser.role}
        </li>
      </ul>
      <div className="d-flex">
        <button className="btn btn-secondary ms-3" onClick={handleLogout}>Log out</button>
      </div>
    </div>
  </div>
</nav>
<div className='d-flex mt-3 text-success'>
    Today's Queue
</div>
    <div className="card bg-body-secondary mt-3">
  <div className="card-body">
    <table className="table">
  <thead>
    <tr>
      <th scope="col">Token</th>
      <th scope="col">Patient</th>
      <th scope="col">status</th>
      <th scope="col">Appointment ID</th>
      <th scope="col" colSpan={2}>Actions</th>
    </tr>
  </thead>
  <tbody>
    {queue.map((q) => (
        <tr key={q.tokenNumber}>
            <td>{q.tokenNumber}</td>
            <td>{q.patientName}</td>
            <td>{q.status}</td>
            <td>{q.appointmentId}</td>
            <td><button className='btn btn-success'>Add medicine</button></td>
            <td><button className='btn btn-info' onClick={() => navigate(`/doctor/report/${q.appointmentId}`)}>Add Report</button></td>
        </tr>
    ))}
  </tbody>
</table>
  </div>
</div>
    </div>
  )
}

export default DoctorDashboard