import { useState } from "react"
import { FaHeart, FaRegHeart } from "react-icons/fa"
import { MdHeartBroken } from "react-icons/md"

const UseStateTask1=()=>{
    const[proposal,setProposal]=useState(null)

    const acceptProposal=()=>{
       setProposal(true)
    }
    const rejectProposal=()=>{
        setProposal(false)
    }
    return(
        <div>
           
            <div className="box">
                {
                proposal===null?<FaRegHeart fill="red"/>:proposal===true?<FaHeart fill="red"/>:<MdHeartBroken fill="red"/>

                }
                <div className="btn">
                    <button onClick={acceptProposal}>Accept</button>
                    <button onClick={rejectProposal}>Reject</button>
                </div>

            </div>
        </div>
    )
}
export default UseStateTask1