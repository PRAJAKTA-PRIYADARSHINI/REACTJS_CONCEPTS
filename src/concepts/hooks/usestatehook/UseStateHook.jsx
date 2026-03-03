import { useState } from "react"

const UseStateHook=()=>{
    // const data=useState()
    const[count,setCount]=useState(0)
    // let val=0
    // console.log(x)
    // console.log(y)
    const updateValue=()=>{
        setCount(count+1)
        // val++;
        // console.log(val)
    }
    const sub=()=>{
        setCount(count-1)
    }
    const reset=()=>{
        setCount(0)
    }
    console.log("Hello") //count will increase due to re-rendering
    return (
    <div>
        <h1>{count}</h1>
        {/* <button onClick={updateValue}>{count}</button> */}
        <button onClick={updateValue}>+1</button>
        <button onClick={sub}>-1</button>
        <button onClick={reset}>Reset</button>
    </div>
    )
}
export default UseStateHook