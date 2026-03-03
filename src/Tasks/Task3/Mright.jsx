import { useRef } from "react"
import { CiUser } from "react-icons/ci"
import { FaRegUserCircle } from "react-icons/fa"
import { HiOutlineDotsHorizontal } from "react-icons/hi"
import { MdEmail } from "react-icons/md"
import { RiLockPasswordLine } from "react-icons/ri"
import { toast,Slide } from "react-toastify"

const Mright=()=>{
    const firstRef=useRef(null)
    const lastRef=useRef(null)
    const userRef=useRef(null)
    const emailRef=useRef(null)
    const passwordRef=useRef(null)
    const cpasswordRef=useRef(null)
    const checkRef=useRef(null)
    const handleform=(e)=>{
        e.preventDefault()
        const firstname=firstRef.current.value
        const lastname=lastRef.current.value
        const username=userRef.current.value
        const email=emailRef.current.value
        const password=passwordRef.current.value
        const cpassword=cpasswordRef.current.value
        const checkbox=checkRef.current.checked
        if(!firstname || !lastname || !username || !email || !password || !cpassword || !checkbox){
            toast.error("All fields are required",{position:"top-center",theme: "dark",transition:Slide,})
            //  toast.warn('🦄 Wow so easy!', {
            //  position: "top-center",
            //  autoClose: 5000,
            //  hideProgressBar: false,
            //  closeOnClick: true,
            //  pauseOnHover: true,
            //  draggable: true,
            //  progress: 1,
            //  theme: "dark",
            //  transition: "Slide",
            // });
            return
        }
        if(password.length<8){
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
        if(!/[A-Z]/.test(password) ){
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
        if(!/[a-z]/.test(password)){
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
        if(!/[0-9]/.test(password)){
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
        if(!/[@$!%*?&]/.test(password)){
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

        if(password!==cpassword){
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
        const data={
            firstname,
            lastname,
            username,
            email,
            password,
            cpassword,
            checkbox
        }
        localStorage.setItem("details",JSON.stringify(data))
    }

    return(
        <div className="mright">
            <div className="right">
                <h3>Register</h3>
                <p>Create your account. It's free and only takes a minute</p>
                <form action="" onSubmit={handleform}>
                    <div className="fn"><CiUser style={{marginLeft:"5px",fontSize:"20px"}}/><input type="text" placeholder="FirstName"  ref={firstRef}/></div>
                    <div className="fn"><CiUser style={{marginLeft:"5px",fontSize:"20px"}}/><input type="text" placeholder="LastName" ref={lastRef}/></div>
                    <div className="fn"><FaRegUserCircle style={{marginLeft:"5px",fontSize:"20px"}}/><input type="text" placeholder="Username" ref={userRef} /></div>
                    <div className="fn"><MdEmail style={{marginLeft:"5px",fontSize:"20px"}}/><input type="email" placeholder="Email" ref={emailRef} /></div>
                    <div className="fn"><RiLockPasswordLine style={{marginLeft:"5px",fontSize:"20px"}}/><input type="password" placeholder="Password" ref={passwordRef}/></div>
                    <div className="fn"><RiLockPasswordLine style={{marginLeft:"5px",fontSize:"20px"}}/><input type="password" placeholder="Confirm password" ref={cpasswordRef} /></div>
                    <div className="check">
                        <input type="checkbox" ref={checkRef}/><p> I accept the Terms of Use and Privacy Policy
                        </p>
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
export default Mright