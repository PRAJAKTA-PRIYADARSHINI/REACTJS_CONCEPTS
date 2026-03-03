import React from 'react'
import { useState } from 'react'
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
const Login = () => {
  const [user,setUser]=useState({
          username:"",
          email:"",
          password:""
      })
      // const eyeref = useRef(null)
      const[passwordicon,setPasswordIcon]=useState(false)
      const navigate = useNavigate()
      // const togglepassword=()=>{
      //   if(eyeref.current.type==="password"){
      //     eyeref.current.type="text"
      //   }
      //   eyeref.current.type="password"
      // }
      const togglepassword = () => {
        setPasswordIcon(!passwordicon)
      }
      
      const{username,email,password}=user
      const handleinput=(e)=>{
          const{name,value}=e.target
          setUser({...user,[name]:value})
      }
      
      const handleform=(e)=>{
          e.preventDefault();
      //     const userdetail=JSON.parse(localStorage.getItem("details"))
      //     console.log(userdetail)
      //     if(username!==userdetail.username || password!==userdetail.password || email!==userdetail.email){
      //         toast.error("invalid credentials",{position:"top-center"})
      //         return
      //     }
      //     toast.success("login successfull",{position:'top-left'})
          
      //      setUser({
      //     username:"",
      //     email:"",
      //     password:"",
      // })
      
      localStorage.setItem("jwt_token",JSON.stringify("ertyui1234567"))
      navigate("/dashboard")
      console.log(user)
    }
  return (
    <div className='w-screen h-screen flex items-center justify-center '>
        
        <form action="" className=' h-[300px] w-[400px] flex p-[80px] justify-center flex-col border-2 border-black rounded-[10px] ' onSubmit={handleform}>
            <h1 className='text-center'>Login form</h1>
            <label htmlFor="">Username</label>
            <input type="text" onChange={handleinput} value={username} className='w-[250px] h-[30px] bg-gray-100 border-2' name="username" />
            <label htmlFor="">Email</label>
            <input type="email" name="email" id="" onChange={handleinput} value={email} className='w-[250px] h-[30px]  bg-gray-100 border-2' />
            <label htmlFor="">Password</label>
           
            <input type={passwordicon?"text":"password"}name="password" onChange={handleinput} value={password}  className='w-[250px] h-[30px] bg-gray-100 border-2 relative' />
             {/* {
              passwordicon?<AiOutlineEyeInvisible  size={"20px"} className='absolute top-[430px] right-[500px] cursor-pointer' onClick={togglepassword} />:
              <AiOutlineEye  size={"20px"} className='absolute top-[430px]  right-[500px] cursor-pointer' onClick={togglepassword} />
             } */}
             <div className='w-[30px] h-[30px] absolute top-[425px] right-[490px] cursor-pointer flex items-center justify-center' onClick={togglepassword}>
              {
                passwordicon?<AiOutlineEye size={20}/>:<AiOutlineEyeInvisible size={20}/>
              }
             </div>
            <button className='h-[30px] w-[150px] bg-gray-600 rounded-[10px] mt-2'>Submit</button>
            <p><Link to="/register">Register</Link></p>
        </form>
    </div>
  )
}

export default Login