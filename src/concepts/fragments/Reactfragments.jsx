import { li, ul } from "framer-motion/client"
import { Fragment } from "react"

const Reactfragments=()=>{
    let arr=["prajakta","alisa","sheela"]
    return (
        <>
        {
            arr.map((ele)=>{
                return(
                <>
                <li>{ele}</li>
                <a href="">{ele}</a>
                </>
            )})
        }
        {/* <Fragment>
            <h1>hiii</h1>
        </Fragment> */}
        </>
    )
}
export default Reactfragments