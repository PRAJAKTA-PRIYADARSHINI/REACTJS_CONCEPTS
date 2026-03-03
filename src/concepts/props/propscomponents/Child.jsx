import React from "react"
const Child=(props)=>{
    console.log(props)
    return(
        <div>
            <h3>{props.name}</h3>
            <h3>{props.age}</h3>
            <h3>{props.email}</h3>
        </div>
    )
}
export default Child