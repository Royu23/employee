import React from 'react'
import { Link, useNavigate } from 'react-router-dom'



const Card =({data})=>{
    const navigate=useNavigate()
    
        
    

    
   return (
    <div>
     
        <div key={data.id}>
      
      <img src={data?.image}></img>
    <h3>${data?.name}</h3>
    <h3>${data?.designation}</h3>
    <h3>${data?.place}</h3>
    <button  onClick={navigate(`/viewdetails/${data.id}`)}>view details</button>
    
    <Link to={`/viewdetails/${data.id}`}>view details</Link>
    </div>
  
  </div>
  )
}


export default Card