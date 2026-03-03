import React from 'react'
import { useState } from 'react'

export const Controlledformhandling = () => {
    // const [username,setusername]=useState("")
    const[formdata,formchange]=useState({
        username:"",
        email:"",
        password:""
    })
    const[errors,errorset]=useState(null)
    // errors → stores whether there is an error
    //errorset → function to update error
    //Initial value = null (no error)
    const handleInput=(e)=>{
        const {name,value}=e.target
        formchange({...formdata,[name]:value})
        // 1️⃣ { ...formdata } → Spread OperatorThis copies the existing state.
        // “Take the old form”
        // 👉 “Copy everything”
        // 👉 “Replace only the field that changed”
        errorset(null)
        // What happens here?
        // User types something.
        // State updates.
        // errorset(null) → Clears the error.
        //✅ This means:If there was an error message and the user starts typing again, the error disappears.
        //to clear the data after submission
        // formchange(value)
        // console.log(e)
    }
    const handleform=(e)=>{
        e.preventDefault()
        if(!formdata.username){
            errorset(true)
            // This means:If username is empty → set error to true
        }
        formdata({
            username:""
        })
    }
  return (
    // Yes — in controlled forms, the state key and input name should match.
    <div>
       
        <form action="" onSubmit={handleform}>
            <label htmlFor="">Username</label>
            <br />
            <input type="text" name='username' onChange={handleInput} value={formdata.username}/>
             {
            errors?<p style={{color:"red"}}>Username is required</p>:""
            }
            <br />
            <label htmlFor="">Email</label>
            <input type="email" name="email" id="" onChange={handleInput} />
            <br />
            <label htmlFor="">Password</label>
            <input type="password" name="password" id="" onChange={handleInput} />
            <button>Submit</button>
        </form>
        <h1>{formdata.username}</h1>
        <h1>{formdata.email}</h1>
        <h1>{formdata.password}</h1>
    </div>
  )
}
export default Controlledformhandling