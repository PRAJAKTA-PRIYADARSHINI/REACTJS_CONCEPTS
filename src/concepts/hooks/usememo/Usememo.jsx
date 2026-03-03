
import React, { useMemo, useState } from 'react'

const Usememo = () => {
    const[count,setcount]=useState(0)
    const expensiveCalculation=useMemo(()=>{
         let sum=0 
        for(let i=1;i<=10000000000;i++){
           
            sum+=i
        }
        return sum

    },[])
    console.log(expensiveCalculation)
  return (
    <div>
        <h1>Usememohook</h1>
        <h1>{count}</h1>
        <button onClick={()=>setcount(count+1)}>Update</button>
    </div>
  )
}

export default Usememo