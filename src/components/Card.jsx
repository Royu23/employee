import React from 'react'
import { Link } from 'react-router-dom'



const Card =({data})=>{
    
     return (
    <div>
     
        <div key={data.id}>
      
      <img src={data?.image}></img>
    <h3>{data?.name}</h3>
    <h3>{data?.designation}</h3>
    <h3>{data?.place}</h3>
    
    
    <Link to={`/viewdetails/${data.id}`}>view details</Link>
    </div>
  
  </div>
  )
}


export default Card