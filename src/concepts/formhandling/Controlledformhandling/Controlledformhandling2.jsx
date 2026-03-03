import React, { useState } from 'react'

export const Controlledformhandling2 = () => {
    const[formdata,setformdata]=useState({
        username:"",
        email:"",
        password:"",
        course:""
    })
    const{username,email,password,course}=formdata
    const handleform=(e)=>{
        e.preventDefault()
        setformdata({
        username:"",
        email:"",
        password:"",
        course:""
    })
    console.log(formdata)

    }
    const handleinput=(e)=>{
        const{name,value}=e.target
        setformdata({...formdata,[name]:value})
        
    }
    
    
  return (
    <div>
        <form action="" onSubmit={handleform}>
            <div>
                <input type="text" name="username" id="" placeholder='name' value={username} onChange={handleinput} />
            </div>
            <div>
                <input type="email" name="email" id="" placeholder='email' value={email} onChange={handleinput} />
            </div>
            <div>
                <input type="password" name="password" id="" placeholder='password' value={password} onChange={handleinput}/>
            </div>
            <div>
                <label htmlFor="">
                    <select name="course" id="" value={course} onChange={handleinput}>
                        <option value=""></option>
                        <option value="B.tech" >B.tech</option>
                        <option value="B.sc" >B.sc</option>
                        <option value="MCA" >MCA</option>
                        <option value="M.tech">M.tech</option>
                    </select>
                </label>
            </div>
            <button>Submit</button>
        </form>
    </div>
  )
}
export default Controlledformhandling2