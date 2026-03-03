import React from 'react'
import { Link } from "react-router-dom";
const Nav = () => {
  return (
    <div className='w-screen h-[78px] bg-linear-65 from-purple-500 to-pink-500 flex items-center justify-around p-3.5 text-white'>
        <div className='w-[15%]  flex items-center justify-center text-3xl font-serif font-bold '>Logo</div>
        <ul className=' w-[40%] h-[100%] flex items-center justify-between gap-2.5 font-bold'>
            <li className=' flex items-center justify-center hover:bg-blue-700 cursor-pointer h-[40px] w-[80px] rounded-[10px]'><Link to="/about">About</Link></li>
            <li className=' flex items-center justify-center hover:bg-blue-700 cursor-pointer h-[40px] w-[80px] rounded-[10px]'><Link to="/home">Home</Link></li>
            <li className='flex items-center justify-center hover:bg-blue-700 cursor-pointer h-[40px] w-[80px] rounded-[10px]'><Link to="/projects">Project</Link></li>
            <li className='flex items-center justify-center hover:bg-blue-700 cursor-pointer h-[40px] w-[80px] rounded-[10px]'><Link to="/contact">Contact</Link></li>
        </ul>
        <button className='bg-blue-500  h-[40px] w-[80px] rounded-[10px] font-bold border-none cursor-pointer'><Link to="/login">Login</Link></button>
    </div>
  )
}

export default Nav