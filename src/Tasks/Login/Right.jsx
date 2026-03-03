import { RiFlashlightFill } from "react-icons/ri"
import girl from "../../assets/girl.png"
const Right=()=>{
    return(
        <div className="right">
            <div className="innerRight">
                <div className="smallCircle"><RiFlashlightFill fill="#FFC107"/></div>
                <img src={girl} alt="" />
            </div>

        </div>
    )
}
export default Right