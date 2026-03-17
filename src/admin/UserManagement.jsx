import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { BASE_URL } from '../services.js/api';
import { adminService } from '../services.js/adminService';

function UserManagement() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [role, setRole] = useState('');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState('');
    const [alert, setAlert] = useState(false);

    const handleName = (e) => {
        setName(e.target.value);
    }

    const handleEmail = (e) => {
        setEmail(e.target.value);
    }

    const handlePassword = (e) => {
        setPassword(e.target.value);
    }

    const handlePhone = (e) => {
        setPhone(e.target.value);
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const response = await adminService.create({
            name,
            email,
            password,
            role,
            phone
        });
        if(!response.error) {
            fetchUsers();
        }
        else {
            setAlert(true);
        }
    }

    const fetchUsers = async () => {
        try{
            setLoading(true);
            const response = await adminService.getAll();
            if(!response.error) {
                setUsers(response.data);
            }
            else {
                setError(response.message);
            }
        } catch (err) {
            setError('Failed to fetch users');
        } finally {
            setLoading(false);
        }
    }

    const handleRole = (e) => {
        setRole(e.target.value);
    }

    useEffect (() => {
        fetchUsers();
    }, []);

     if (loading) return <div>Loading users...</div>;
    if (error) return <div>Error: {error}</div>;

  return (
    <div>
        <div className="card bg-body-secondary">
  <div className="card-body">
    <h5 className="card-title">Add receptionatist, doctor or patient</h5>
   <form>
     <div className='row'>
        <div className='col-4'>Name</div>
        <div className='col-4'>Email</div>
    </div>
    <div className='row'>
        <div className='col-4'>
            <input className='bg-white text-black' type="text" placeholder='Enter name' name='name' value={name.value} onChange={handleName} required/>
        </div>
        <div className='col-4'>
            <input className='bg-white text-black' type="email" placeholder='Enter email' name='email' value={email.value} onChange={handleEmail} required/>
        </div>
    </div>
    <div className='row mt-3'>
        <div className='col-4'>Password</div>
        <div className='col-4'>Role</div>
        <div className='col-4'>Phone (Optional)</div>
    </div>
    <div className='row'>
        <div className='col-4'>
            <input className='bg-white text-black' type="password" placeholder='Enter password' name='password' value={password.value} onChange={handlePassword} required/>
        </div>
        <div className='col-4'>
            <select className="form-select" value={role} onChange={handleRole}>
  <option value="patient">Patient</option>
  <option value="doctor">Doctor</option>
  <option value="receptionist">Receptionist</option>
</select>
        </div>
        <div className='col-4'>
            <input className='bg-white text-black' type="number" placeholder='Enter phone' name='phone' value={phone.value} onChange={handlePhone}/>
        </div>
    </div>
    <div className='row mt-3'>
        <div className='col-3'>
            <button className='btn btn-success' onClick={handleSubmit}>Add User</button>
        </div>
    </div>
    {alert &&<div className="alert alert-danger" role="alert">
  Wrong credentials
</div>}
   </form>
  </div>
</div>



        <div className="card bg-body-secondary mt-3">
  <div className="card-body">
    <h5 className="card-title">Users in this clinic</h5>
    <table className="table">
  <thead>
    <tr>
      <th scope="col">Name</th>
      <th scope="col">Email</th>
      <th scope="col">Role</th>
      <th scope="col">Phone</th>
    </tr>
  </thead>
  <tbody>
    {users.map((user) => (
        <tr key={user.email}>
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td>{user.role}</td>
            <td>{user.phone}</td>
        </tr>
    ))}
  </tbody>
</table>
  </div>
</div>
    </div>
  )
}

export default UserManagement