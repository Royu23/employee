import React from 'react'
import { useParams } from 'react-router-dom';
const EmployeeDetails = () => {
    const {chumma}=useParams();
  return (
    <div>
      <h1>{chumma}</h1>

    </div>
  )
}

export default EmployeeDetails