import React from 'react'
import Nav from './Nav'
import { Outlet } from 'react-router-dom'

const Mainpage = () => {
  return (
    <div>
        <Nav/>
        <Outlet/>
        {/* the component that has children will have this tag only */}
        {/* to show the children */}
        </div>
  )
}

export default Mainpage