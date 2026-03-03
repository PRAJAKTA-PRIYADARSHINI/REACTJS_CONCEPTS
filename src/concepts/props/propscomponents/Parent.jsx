import Child from "./Child"
// import React from "react"
const Parent=()=>{
    let childname="Sundari";
    return(
        <div>
            <Child name="Sundari" age={22} email="sundari@gmail.com"/>
            <hr />
            <Child name="Prajakta" age={23} email="prajakta@gmail.com"/>
            <hr />
            <Child name={childname}/>

        </div>
        
    )
}
export default Parent