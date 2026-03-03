import { Fragment } from "react";
const ListAndKeys=()=>{
    let arr=["sundari","sheela","leela","shakeela"]
    return (
        <div>
            {
                arr.map((ele,index)=>{
                    // return <h1 key={index}>{ele}</h1>
                    return (
                    <Fragment key={index}>
                        <h1>{ele}</h1>
                        <p>Hello</p>
                    </Fragment>
                    )
                    })
            }
        </div>
    )
}
export default ListAndKeys