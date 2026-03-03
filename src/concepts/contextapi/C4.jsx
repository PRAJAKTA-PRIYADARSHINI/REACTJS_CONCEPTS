import React,{ useContext }from 'react'
import Contextapi, { GlobalContext } from './Contextapi'
const C4 = () => {
    const res=useContext(GlobalContext)
        console.log(res)
  return (
    <div>C4</div>
  )
}

export default C4