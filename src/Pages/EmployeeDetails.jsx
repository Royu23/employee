import React from 'react'
import { data, useParams } from 'react-router-dom';
import  { useState } from 'react';
import Card from'../components/Card';

const EmployeeDetails = () => {
  
    const {chumma}=useParams();
    console.log(useParams());
  return (
    <h1>{chumma}</h1>
)}

export default EmployeeDetails