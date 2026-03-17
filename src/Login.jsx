import React, { use, useState } from 'react'
import { login } from './services.js/api';
import { useNavigate } from 'react-router-dom';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [alert, setAlert] = useState(false);
    const navigate = useNavigate();

    function handleEmail(e) {
        setEmail(e.target.value);
    }

    function handlePassword(e) {
        setPassword(e.target.value);
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const response = await login({
            email,
            password
        });
        console.log(response);
        if(!response.data.error) {
            const token = response.data.token;
            const user = {
                id: response.data.user.id,
                name: response.data.user.name,
                email: response.data.user.email,
                role: response.data.user.role,
                clinicId: response.data.user.clinicId,
                clinicName: response.data.user.clinicName,
                clinicCode: response.data.user.clinicCode
            }
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));
            if(user.role === 'admin') {
                navigate('/admin');
            }
            else if(user.role === 'doctor') {
                navigate('/doctor');
            }
            else {
                navigate('/');
            }
        }
        else {
            setAlert(true);
        }
    }

  return (
    <>
        <div className="card w-100">
  <div className="card-body">
    <h2 className="card-title">Clinic Management</h2>
    <h4 className='mb-5'>Log In</h4>
    <form>
  <div className="mb-3">
    <input type="text" className="form-control mb-3" placeholder='Email' name='email' value={email.value} onChange={handleEmail}></input>
    <input type="password" className="form-control mb-3" placeholder='Password*' name='password' value={password.value} onChange={handlePassword}></input>
    </div>
    </form>
    <button className='btn btn-primary' onClick={handleSubmit}>Sign In</button>
  </div>
  {alert &&<div class="alert alert-danger" role="alert">
  Wrong credentials
</div>}
</div>
    </>
  )
}

export default Login