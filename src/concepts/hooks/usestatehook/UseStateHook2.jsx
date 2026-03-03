import { useState } from "react"
const UseStateHook2=()=>{
    const [count,setcount]=useState(0)
    // const updatevalue=()=>{
    //     setcount(count+1)
    // }
    // updatevalue()

return(
    <div>
        <h1>{count}</h1>
        <button onClick={()=>{setcount(count+1)}}>click</button>
        {/* if no callback function is used it runs immediately during rendering
        Cause infinite re-render loop
        Not wait for the click */}
        {/* when callback function is used */}
        {/* React stores the function
        Runs it only when clicked */}
    </div>
)
}


export default UseStateHook2