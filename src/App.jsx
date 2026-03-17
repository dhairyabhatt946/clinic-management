import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './Login'
import Dashboard from './dashboard'
import AdminDashboard from './admin/AdminDashboard'
import ProtectedRoute from './services.js/ProtectedRoute'
import UserManagement from './admin/UserManagement'
import PatientDashboard from './patient/PatientDashboard'
import DoctorDashboard from './doctor/DoctorDashboard'
import AddReport from './doctor/AddReport'

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/login' element={<Login/>} />
        <Route element={<ProtectedRoute />}>
          <Route path='/' element={<Dashboard/>} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path='/admin' element={<AdminDashboard/>} />
        </Route>
        <Route path='/admin/users' element={<UserManagement/>} />
        <Route path='/patient' element={<PatientDashboard/>} />
        <Route path='/doctor' element={<DoctorDashboard/>}/>
        <Route path='/doctor/report/:id' element={<AddReport/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
