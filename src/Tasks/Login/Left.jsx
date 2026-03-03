import { useRef } from "react"
import { FaFacebookSquare } from "react-icons/fa"
import { FcGoogle } from "react-icons/fc"
import { toast,Bounce } from "react-toastify"

const Left=()=>{
    const username=useRef(null)
    const passwordX=useRef(null)
    const handleform=(e)=>{
        e.preventDefault()
        const nameExtract=username.current.value
        const passwordExtract=passwordX.current.value
       
        if(!nameExtract || !passwordExtract){
            toast.warn('All fields are manadatory', {
                position: "top-center",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                transition: Bounce,
            });
            return
        }
        else{
            //  console.log(nameExtract)
            //  console.log(passwordExtract)
            const data={
                nameExtract,
                passwordExtract
            }
            localStorage.setItem("details",JSON.stringify(data))
             toast.success('Form submitted', {
                position: "top-center",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                transition: Bounce,
            });
            username.current.value=""
            passwordX.current.value=""
            
            return
        }
    }
    return(
        <div className="left">
            <h2 style={{fontWeight:700,letterSpacing:"1px"}}>LOGIN</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit</p>
            <form onSubmit={handleform}>
                <input type="text" placeholder="  Username" ref={username}/>
                <input type="password" placeholder="  Password" ref={passwordX} />
                <div className="btn">
                <button>Login Here</button>
                <button><b>Login</b> with Others</button>
                <button><span><FcGoogle/></span>Login with <b>google</b></button>
                <button><span><FaFacebookSquare fill="blue"  /></span>Login with <b>Facebook</b></button>
                </div>
                

            </form>

        </div>
    )
}
export default Left