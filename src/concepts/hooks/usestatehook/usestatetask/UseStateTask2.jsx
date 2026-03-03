import { useState } from "react"
import dog from "../../../../assets/dog.webp"

const UseStateTask2=()=>{
    const[change,changeDetails]=useState("Prajakta")
    const[age,agechange]=useState(23)
    const[email,emailchange]=useState("prajakta@gmail.com")
    const[gender,genderchange]=useState("Female")
    const[PhoneNo,numberchange]=useState(1234567890)
    const[bloodgroup,bgrouping]=useState("AB+")
    const[location,locationchange]=useState("Cuttack")
    const Naming=()=>{
        const name=prompt("Enter your Name")
        changeDetails(name)
    }
    const aging=()=>{
        const age=prompt("Enter your Age")
        agechange(age)
    }
    const emailing=()=>{
        const email=prompt("Enter the email you want to change")
        emailchange(email)
    }
    const gendering=()=>{
        const gender=prompt("Change the gender (Male/Female)")
        genderchange(gender)
    }
    const numbering=()=>{
        const PhoneNo=prompt("Enter the number to change")
        numberchange(PhoneNo)
    }
    const bloodgrouping=()=>{
        const bloodgroup=prompt("Enter the bloodgroup to change")
        bgrouping(bloodgroup)
    }
    const locationing=()=>{
        const location=prompt("Enter the location to change")
        locationchange(location)
    }
   
    return(
        <div>
        <div className="card">
            <div className="imagepart">
                <img src={dog} alt="" />
            </div>
            <div className="details">
                <h3>Name: {change}</h3>
                <h3>Age: {age}</h3>
                <h3>Email:{email} </h3>
                <h3>Gender: {gender}</h3>
                <h3>Phone no: {PhoneNo}</h3>
                <h3>Blood Group: {bloodgroup}</h3>
                <h3>Location: {location}</h3>
            </div>
            
        </div>
        <div className="btns">
            <button onClick={Naming}>Name</button>
            <button onClick={aging}>Age</button>
            <button onClick={emailing}>Mail</button>
            <button onClick={gendering}>Gender</button>
            <button onClick={numbering}>PhoneNo</button>
            <button onClick={bloodgrouping}>Blood Group</button>
            <button onClick={locationing}>Location</button>
        </div>
        </div>
    )
}
export default UseStateTask2