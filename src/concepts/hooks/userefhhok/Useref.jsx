import { useRef} from "react"

const Userref=()=>{
    // const[text,setText]=useState("prajakta")
    const nameRef=useRef()
    console.log(nameRef)
    const updatename=()=>{
        nameRef.current.innerText="Leela"
    }
     console.log("hiii")
    return(
        <div>
            {/* <h1>{text}</h1>
            <button onClick={()=>setText("leela")}>Update</button> */}
            <h1 ref={nameRef}>Prajakta</h1>
            <button onClick={updatename}>Update</button>
        </div>
    )
}
export default Userref