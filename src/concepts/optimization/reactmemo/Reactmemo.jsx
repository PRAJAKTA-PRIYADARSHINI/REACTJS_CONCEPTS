import React, { useState } from 'react'
import Child from './Child'

const Reactmemo = () => {
    const[count,updatecount]=useState(0)
  return (
    <div>
        <h1>Reactmemo</h1>
        <p>{count}</p>
        <button onClick={()=>updatecount(count+1)} className='bg-blue-600 p-3'>Update</button>
        <Child name="leela"/>
    </div>
  )
}

export default Reactmemo