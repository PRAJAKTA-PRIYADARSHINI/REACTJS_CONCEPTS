import React, { useEffect, useState } from 'react'

const Useeffect = () => {
     const[count,setcount]=useState(0)
     const[val,setval]=useState(10)
     const fdata=()=>{
        console.log("fadat")
     }
    //  useEffect(()=>{
    //     fdata()
    //  },[])
   //  useEffect(()=>{
   //      fdata()
   //   },[count,val])
   useEffect(()=>{
      fdata()
   })
  return (
    <div>
        <h1>useefftect</h1>
        <h1>{count}</h1>
        <h1>{val}</h1>
        <button onClick={()=>setcount(count+1)}>update</button>
        <button onClick={()=>setval(val+10)}>update val</button>
    </div>
  )
}

export default Useeffect