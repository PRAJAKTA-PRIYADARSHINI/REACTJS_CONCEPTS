import { CiHome } from "react-icons/ci";
import { GiHamburgerMenu } from "react-icons/gi";
import { SiSpacex } from "react-icons/si";
import sundari from "../../assets/sundari.jpg"
const Icons=()=>{
    return( 
    <div>
        <h1>Icon</h1>
    <h1><SiSpacex size={500} color={"red"} /></h1>
    <h1><GiHamburgerMenu color={"red"} /></h1>
    <CiHome fill={"blue"} color={"red"} />
    <img src={sundari} alt="" width={300} />
    </div>
    
)
}
export default Icons