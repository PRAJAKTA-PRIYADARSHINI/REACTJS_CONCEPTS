// import { useState } from "react"

const StatePropsChild=({data,datachange})=>{
    console.log("child")
    // const[val,setVal]=useState(10)
    return(
        <div>
            <h2>{data}</h2>
            <button onClick={()=>datachange(data+1)}>Update in child</button>
            <hr />
            {/* <h2>{val} in child</h2>
            <button onClick={()=>setVal(val+10)}>update val</button> */}
        </div>
    )
}
export default StatePropsChild