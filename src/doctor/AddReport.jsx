import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { doctorService } from '../services.js/doctorService';

function AddReport() {
    const {id} = useParams();
    const [diagnosis, setDiagnosis] = useState('');
    const [test, setTest] = useState('');
    const [remarks, setRemarks] = useState('');
    const [alert, setAlert] = useState(false);
    const navigate = useNavigate();

    const handleDiagnosis = (e) => {
        setDiagnosis(e.target.value);
    }

    const handleTest = (e) => {
        setTest(e.target.value);
    }

    const handleRemarks = (e) => {
        setRemarks(e.target.value);
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
                const response = await doctorService.addReports(id, {
                    diagnosis,
                    test,
                    remarks,
                });
                if(!response.error) {
                    navigate('/doctor');
                }
                else {
                    setAlert(true);
                }
    }

  return (
    <div>
        <h3 className='text-success'>Add Medical Report</h3>
        <div className="card">
  <div className="card-body">
    <div>
        Appointment ID
    </div>
    <div>
        <input type="text" className='bg-white text-black' name='id' value={id} disabled/>
    </div>
    <div className='mt-3'>
        Diagnosis*
    </div>
    <div>
        <input type="text" className='bg-white text-black' name='diagnosis' value={diagnosis.value} onChange={handleDiagnosis} required/>
    </div>

    <div className='mt-3'>
        Test Recommended (Optional)
    </div>
    <div>
        <input type="text" className='bg-white text-black' name='test' value={test.value} onChange={handleTest}/>
    </div>

    <div className='mt-3'>
        Remarks (Optional)
    </div>
    <div>
        <input type="text" className='bg-white text-black' name='remarks' value={remarks.value} onChange={handleRemarks}/>
    </div>

    <button className='btn btn-success mt-3' onClick={handleSubmit}>Save</button>
    {alert &&<div className="alert alert-danger" role="alert">
  Wrong credentials
</div>}
  </div>
</div>
    </div>
  )
}

export default AddReport