import { useState } from "react"
// import dog from "../../../../assets/dog.webp"

const UseStateTask22=()=>{
    const[userData,setUserData]=useState({
        name:"sundari",
        age:23,
        email:"sundari@gmail.com",
        gender:"female",
        phoneno:1234567890,
        bloodgroup:"B+",
        loc:"Cuttack"
    })
    const{name,age,email,gender,phoneno,bloodgroup,loc}=userData
    const updatename=()=>{
        const newvalue=prompt("enter your name");
        setUserData({...userData,name:newvalue})
    }
    const updateage=()=>{
        const newvalue=prompt("enter your age")
        setUserData({...userData,age:newvalue})
    }
    const updateemail=()=>{
        const newvalue=prompt("Enter your email")
        setUserData({...userData,email:newvalue})
    }
    const updategender=()=>{
        const newvalue=prompt("Enter the gender");
        setUserData({...userData,gender:newvalue})
    }
    const updatephoneno=()=>{
        const newvalue=prompt("enter the phoneno")
        setUserData({...userData,phoneno:newvalue})
    }
    const updateblood=()=>{
        const newvalue=prompt("enter the blood group")
        setUserData({...userData,bloodgroup:newvalue})
    }
    const updateloc=()=>{
        const newvalue=prompt("enter the bloodgroup")
        setUserData({...userData,loc:newvalue})
    }
    return(
        <div>
        <div className="card2">
            <div className="imagepart2">
                <img src="https://img.freepik.com/free-photo/portrait-beautiful-purebred-pussycat-with-shorthair-orange-collar-neck-sitting-floor-reacting-camera-flash-scared-looking-light-indoor_8353-12551.jpg?semt=ais_wordcount_boost&w=740&q=80" alt="" />
            </div>
            <div className="details2">
                <h3>Name:{name}</h3>
                <h3>Age: {age}</h3>
                <h3>Email:{email} </h3>
                <h3>Gender: {gender}</h3>
                <h3>Phone no: {phoneno}</h3>
                <h3>Blood Group: {bloodgroup}</h3>
                <h3>Location: {loc}</h3>
            </div>
            
        </div>
        <div className="btns2">
            <button onClick={updatename}>Name</button>
            <button onClick={updateage}>Age</button>
            <button onClick={updateemail}>Mail</button>
            <button onClick={updategender}>Gender</button>
            <button onClick={updatephoneno}>PhoneNo</button>
            <button onClick={updateblood}>Blood Group</button>
            <button onClick={updateloc}>Location</button>
        </div>
        </div>
    )
}
export default UseStateTask22