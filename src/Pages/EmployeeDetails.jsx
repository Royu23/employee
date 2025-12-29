import React from 'react'
import { data, useParams } from 'react-router-dom';
import card from '../components/Card';
const EmployeeDetails = () => {
    const {chumma}=useParams();
  return (
    <div>
      <h1 >{chumma}</h1>
   

    </div>
  )
}

export default EmployeeDetails