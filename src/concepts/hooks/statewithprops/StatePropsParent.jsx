import { useState } from "react"
import StatePropsChild from "./StatePropsChild"
const StatePropsParent=()=>{
    const[data,datachange]=useState(0)
    console.log("parent")
    return(
        <div>
            <h2>{data} in parent</h2>
            <button onClick={()=>datachange(data+1)}>Update in parent</button>
            <hr />
            <StatePropsChild data={data} datachange={datachange}/>

        </div>
    )
}
export default StatePropsParent