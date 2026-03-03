const Task2=()=>{
    let obj1={
        bio:"I am a frontend developer",
        username:"Prajakta Priyadarshini",
        gender:"Female",
        img_url:"https://thumb.photo-ac.com/2a/2a921e47ef53e782b2b4e16a1b236bd9_t.jpeg",
        email:"sundari@gmail.com",
        phone:9876920000,
        education:"MCA",
        address:{
            state:"Odisha",
            city:"BBSR"
        }
    }
    let{bio,username,gender,img_url,email,phone,education,address:{state,city}}=obj1
    
    return(
        <div className="c">
            <div className="cards">
                <div className="abouts">
                <h1>{username}</h1>
                <p>{bio}</p>
                <p>Gender:{gender}</p>
                <p>Email:{email}</p>
                <p>Phone:{phone}</p>
                <p>Education:{education}</p>
                <p>State:{obj1.address.state}</p>
                <p>City:{obj1.address.city}</p>
                <button>Follow</button>
            </div>
        </div>
        </div>
        
    )
}
export default Task2