import { useRef } from "react"
import { toast } from "react-toastify"

const UncontrolledFormHandling=()=>{
    const usernameRef=useRef(null)
    const passwordRef=useRef(null)
    const maleRef=useRef(null)
    const femaleRef=useRef(null)
    const otherRef=useRef(null)
    const handleform=(e)=>{
        e.preventDefault()
        console.log(e)
        // console.log(usernameRef.current.value)
        // alert("Form submitted")
        const username=usernameRef.current.value
        const password=passwordRef.current.value
        // const male=maleRef.current.checked
        // const female=femaleRef.current.checked
        // const other=otherRef.current.checked
        const gender=(maleRef.current.checked)?"male":(femaleRef.current.checked)?"female":(otherRef.current.checked)?"others":null
        if(!username){
            // alert("All fields are required");
            toast.error("All fields are required",{position:"top-center",theme: "dark",transition: "Zoom",})
            // toast.warn('🦄 Wow so easy!', {
            //     position: "top-center",
            //     autoClose: 5000,
            //     hideProgressBar: false,
            //     closeOnClick: true,
            //     pauseOnHover: true,
            //     draggable: true,
            //     progress: 1,
            //     theme: "dark",
            //     transition: "Slide",
            // });
            return
        }
        if(!password){
            passwordRef.current.style.outline="2px solid red";
            toast.error("Password is required",{position:"top-center",theme: "dark",transition: "Zoom",})
            setTimeout(()=>{
                passwordRef.current.style.outline="none";
            },2000)
            //when password is not given the red box will appear then after 2secs it will dissapear
            return
        }
        console.log("hello")
            const data={
                username,
                password,
                gender
            }

            localStorage.setItem("details",JSON.stringify(data))
        

    }
    return(
        <>
        <h1>Uncontrolled Form</h1>
        <form onSubmit={handleform}>
            <input type="text" placeholder="Enter your name" ref={usernameRef}/>
            <input type="password" placeholder="password" ref={passwordRef} />
            <label htmlFor="">
                <input type="radio" value="male" id="male" name="gender" ref={maleRef}/>Male
                <input type="radio" value="female" id="female" name="gender"ref={femaleRef}/>Female
                <input type="radio" value="others" id="others" name="gender"ref={otherRef}/>Others
            </label>
            <br />
            <button>Submit</button>
        </form>
        </>
    )
}
export default UncontrolledFormHandling