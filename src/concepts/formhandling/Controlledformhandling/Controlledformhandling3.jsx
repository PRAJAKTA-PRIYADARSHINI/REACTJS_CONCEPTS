import React, { useState } from 'react'

const Controlledformhandling3 = () => {
    // const[check,setcheck]=useState(null)
    const[formdata,setdata]=useState({
        username:"",
        hobby:false
    })
    const{username,hobby}=formdata
    const handleform=(e)=>{
        e.preventDefault()
        
    }
    console.log(formdata)
    const handleinput=(e)=>{
        const{name,type,value,checked}=e.target
        setdata({...formdata,[name]:type==='checkbox'?checked:value})
        // setdata({
        // username:"",
        // hobby:""
        // })
       
    }
      
  return (
    <div>
        <form action="" onSubmit={handleform}>
            <input type="text" name="username" id="" placeholder='username' value={username} onChange={handleinput}/>
            {/* <input type="checkbox" name="hobby" id="" onChange={handleinput} value="cooking"/>Cooking */}
            <input type="checkbox" name="hobby" id="" onChange={handleinput} value="painting" checked={hobby}/>painting
            <button>Submit</button>
        </form>
    </div>
  )
}

export default Controlledformhandling3