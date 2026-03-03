import { useRef } from "react"
import "./Usereftask.css"
const Usereftask=()=>{
    const themeref=useRef()
    const changeTheme=()=>{
        themeref.current.classList.toggle("dark")
    //     console.log(themeref.current.classList.add("dark"))
    //     console.log(themeref.current.classList.toggle("dark"))
    //     console.log(themeref.current.classList.value)
    }
    return(
        <div className="homepage" ref={themeref}>
            <button onClick={changeTheme}>Theme</button>
           <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Maxime deserunt soluta nihil, nesciunt vel placeat, cum eos hic temporibus beatae sunt unde quae? Debitis sed, quibusdam doloribus dolor ullam deserunt, pariatur iste velit magni atque exercitationem. Quo, dolor eaque dolorem qui consectetur quasi minus asperiores culpa quis harum amet perspiciatis.</p> 
        </div>
    )
}
export default Usereftask