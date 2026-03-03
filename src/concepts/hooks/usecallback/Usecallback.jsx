import React, { useCallback, useState } from 'react'
import Child from './Child'

const Usecallback = () => {
    const[count,setcount]=useState(0)
    console.log("Parent")
    const deleteuser=useCallback(()=>{
        console.log("user deleted")
    },[])
  return (
    <div>
        <h1>Usecallback</h1>
        <p>{count}</p>
        <button onClick={()=>setcount(count+1)}>Update</button>
        <Child data={deleteuser}/>
    </div>
  )
}

export default Usecallback