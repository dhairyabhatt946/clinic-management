import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Dashboard() {
    const navigate = useNavigate();
    const [alert, setAlert] = useState(false);

  return (
    <>
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    <Link to={'/'} className='text-decoration-none text-black'>Dashboard</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <button className='btn btn-primary ms-5' onClick={() => {
            const user = localStorage.getItem('user');
            const parsedUser = JSON.parse(user)
            if(parsedUser.role === 'admin') {
                navigate('/admin');
            }
            else {
                setAlert(true);
            }
          }}>admin</button>
          <button className='btn btn-primary ms-5' onClick={() => {
            const user = localStorage.getItem('user');
            const parsedUser = JSON.parse(user)
            if(parsedUser.role === 'doctor') {
                navigate('/doctor');
            }
            else {
                setAlert(true);
            }
          }}>doctor</button>
        </li>
      </ul>
    </div>
  </div>
</nav>
<div>
    <h3>Welcome to the Clinic!!</h3>
    <h4>Choose which role you belong to</h4>
</div>
{alert &&<div class="alert alert-danger" role="alert">
  Access Denied
</div>}
    </>
  )
}
import { useState } from 'react';

export default Dashboard