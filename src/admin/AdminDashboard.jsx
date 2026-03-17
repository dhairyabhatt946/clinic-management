import React, { use } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function AdminDashboard() {
    const user = localStorage.getItem('user');
    const parsedUser = JSON.parse(user);
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    }

  return (
    <div>
        <nav className="navbar navbar-expand-lg bg-success">
  <div className="container-fluid">
    <Link to={'/admin'} className='text-decoration-none text-white fs-3'>Clinic Queue</Link>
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
        <button className="btn btn-secondary ms-3" onClick={() => {
            navigate('/admin/users')
        }}>Users</button>
        <button className="btn btn-secondary ms-3" onClick={handleLogout}>Log out</button>
      </div>
    </div>
  </div>
</nav>
<div className='d-flex mt-3 text-success'>
    My Clinic
</div>
<div className="card">
  <div className="card-body">
    <h5 className="card-title">{parsedUser.clinicName}</h5>
    <h6 className="card-subtitle mb-2">Clinic code: {parsedUser.clinicCode}</h6>
    <p className="card-text">Share this code with patients, doctors and receptionists so they can register and join your clinic</p>
    
  </div>
</div>
    </div>
  )
}

export default AdminDashboard