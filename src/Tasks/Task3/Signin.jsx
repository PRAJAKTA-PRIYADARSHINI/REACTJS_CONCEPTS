
import Mleft from "./Mleft"

const Signin=()=>{
    return(
        <div className="signpage">
            <Mleft/>
            <div className="sign">
            <h3>Sign in to your account</h3>
            <form action="">
                <div className="fn"><FaRegUserCircle style={{marginLeft:"5px",fontSize:"20px"}}/><input type="text" placeholder="Username"  /></div>
                <div className="fn"><RiLockPasswordLine style={{marginLeft:"5px",fontSize:"20px"}}/><input type="password" placeholder="Password" /></div>
                <div className="forgot"><a href=""><u>forgot password?</u></a></div>
                <button>SUBMIT</button>
            </form>
        </div>
        </div>
        
    )
}
export default Signin