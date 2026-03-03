import { useState } from "react"
import { CiUser } from "react-icons/ci"
import { FaRegUserCircle } from "react-icons/fa"
import { HiOutlineDotsHorizontal } from "react-icons/hi"
import { MdEmail } from "react-icons/md"
import { RiLockPasswordLine } from "react-icons/ri"
import { toast,Slide } from "react-toastify"

const Mright2=()=>{
    const [formdata,formchange]=useState({
        firstname:"",
        lastname:"",
        username:"",
        email:"",
        password:"",
        cpassword:"",
        checkbox:false
    })
    const[error,errorset]=useState(false)
    const handleinput=(e)=>{
        const{name,value}=e.target
        formchange({...formdata,[name]:value})
        errorset(null)
    }
    const handleform=(e)=>{
        e.preventDefault()
       console.log(e)
        if(!formdata.firstname || !formdata.lastname || !formdata.username || !formdata.email || !formdata.password || !formdata.cpassword || !formdata.checkbox){
            errorset(true)
            toast.error("All fields are required",{position:"top-center",theme: "dark",transition:Slide,})
            return
        }
        if(formdata.password.length<8){
            errorset(true)
            toast.error("Password must be minimum 8 characters",{position: "top-center",
             autoClose: 5000,
             hideProgressBar: false,
             closeOnClick: true,
             pauseOnHover: true,
             draggable: true,
             progress: 1,
             theme: "dark",
             transition: Slide,})
            return
        }
        if(!/[A-Z]/.test(formdata.password) ){
            errorset(true)
            toast.error("Password must contain atleast one uppercaseletter ",{position: "top-center",
             autoClose: 5000,
             hideProgressBar: false,
             closeOnClick: true,
             pauseOnHover: true,
             draggable: true,
             progress: 1,
             theme: "dark",
             transition: Slide,})
            return
        }
        if(!/[a-z]/.test(formdata.password)){
            errorset(true)
            toast.error("Password must contain atleast one lowercase letter ",{position: "top-center",
             autoClose: 5000,
             hideProgressBar: false,
             closeOnClick: true,
             pauseOnHover: true,
             draggable: true,
             progress: 1,
             theme: "dark",
             transition: Slide,})
            return
        }
        if(!/[0-9]/.test(formdata.password)){
            errorset(true)
             toast.error("Password must contain atleast one numeric value ",{position: "top-center",
             autoClose: 5000,
             hideProgressBar: false,
             closeOnClick: true,
             pauseOnHover: true,
             draggable: true,
             progress: 1,
             theme: "dark",
             transition: Slide,})
             return
        }
        if(!/[@$!%*?&]/.test(formdata.password)){
            errorset(true)
             toast.error("Password must contain atleast special character ",{position: "top-center",
             autoClose: 5000,
             hideProgressBar: false,
             closeOnClick: true,
             pauseOnHover: true,
             draggable: true,
             progress: 1,
             theme: "dark",
             transition: Slide,})
             return
        }

        if(formdata.password!==formdata.cpassword){
            errorset(true)
            toast.warn("Password is not matching",{position: "top-center",
             autoClose: 5000,
             hideProgressBar: false,
             closeOnClick: true,
             pauseOnHover: true,
             draggable: true,
             progress: 1,
             theme: "dark",
             transition: Slide,})
            return
        }
       
        toast.success("form submitted",{position: "top-center",
             autoClose: 5000,
             hideProgressBar: false,
             closeOnClick: true,
             pauseOnHover: true,
             draggable: true,
             progress: 1,
             theme: "dark",
             transition: Slide,})
        formchange({
            firstname:"",
            lastname:"",
            username:"",
            email:"",
            password:"",
            cpassword:"",
            checkbox:false
        })
         console.log(formdata)
        localStorage.setItem("details",JSON.stringify(formdata))
    }

    return(
        <div className="mright">
            <div className="right">
                <h3>Register</h3>
                <p>Create your account. It's free and only takes a minute</p>
                <form action="" onSubmit={handleform}>
                    <div className="fn"><CiUser style={{marginLeft:"5px",fontSize:"20px"}}/><input type="text"name="firstname" onChange={handleinput} value={formdata.firstname}placeholder="FirstName"  />
                    {
                        error?<p style={{color:"red"}}>Firstname is required</p>:""
                    }
                    </div>
                    
                    <div className="fn"><CiUser style={{marginLeft:"5px",fontSize:"20px"}}/>
                    <input type="text" placeholder="LastName" onChange={handleinput}name="lastname" value={formdata.lastname} />
                    {
                        error?<p style={{color:"red"}}>Lastname is required</p>:""
                    }
                    </div>
                    

                    <div className="fn"><FaRegUserCircle style={{marginLeft:"5px",fontSize:"20px"}}/>
                    <input type="text" placeholder="Username" onChange={handleinput}name="username" value={formdata.username} />
                    {
                        error?<p style={{color:"red"}}>Username is required</p>:""
                    }
                    </div>
                    

                    <div className="fn"><MdEmail style={{marginLeft:"5px",fontSize:"20px"}}/>
                    <input type="email"name="email" onChange={handleinput}placeholder="Email"value={formdata.email} />
                     {
                        error?<p style={{color:"red"}}>Email is required</p>:""
                    }
                    </div>
                   

                    <div className="fn"><RiLockPasswordLine style={{marginLeft:"5px",fontSize:"20px"}}/>
                    <input type="password" name="password" onChange={handleinput}placeholder="Password" value={formdata.password}/>
                    {
                        error?<p style={{color:"red"}}>password is required</p>:""
                    }
                    </div>
                    

                    <div className="fn"><RiLockPasswordLine style={{marginLeft:"5px",fontSize:"20px"}}/><input type="password" name="cpassword"placeholder="Confirm password"onChange={handleinput} value={formdata.cpassword} /></div>
                    <div className="check">
                        <input type="checkbox" name="checkbox" onChange={handleinput} value={formdata.checkbox}/><p> I accept the Terms of Use and Privacy Policy
                        </p>
                        {
                        error?<p style={{color:"red"}}>checkbox is required</p>:""
                    }
                    </div>
                    <div className="signin">
                        <p>Already a member? <a href="">Sign In</a></p>
                        <button>SIGN UP</button>
                    </div>
                </form>
                <div className="or">
                    <strike><p>12345678901234567890</p></strike> <p>Sign up with</p> <strike><p>12345678901234567890</p></strike>
                </div>
                <div className="dot">
                    <div className="dots"></div>
                    <div className="dots"></div>
                    <div className="dots"></div>
                </div>

            </div>
        </div>
    )
}
export default Mright2