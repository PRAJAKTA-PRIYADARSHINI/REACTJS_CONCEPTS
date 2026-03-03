const Task1=()=>{
    let obj={
        bio:"I am a frontend developer",
        username:"Prajakta Priyadarshini",
        gender:"Female",
        // img_url:"https://i.pinimg.com/236x/4d/91/58/4d915862f4d3453fdcb9ce8c2bff2020.jpg",
        img_url:"https://www.profilebakery.com/wp-content/uploads/2025/05/sunset-shooting-2-796x1024.jpg",
        email:"sundari@gmail.com",
        phone:9876920000,
        education:"MCA",
        address:{
            state:"Odisha",
            city:"BBSR"
        }
    }
    let{bio,username,gender,img_url,email,phone,education,address:{state,city}}=obj
    
    return(
        <div className="card">
            <div className="image">
                <img src={img_url} alt="" />
            </div>
            <div className="about">
                <h1>{username}</h1>
                <p>{bio}</p>
                <p>Gender:{gender}</p>
                <p>Email:{email}</p>
                <p>Phone:{phone}</p>
                <p>Education:{education}</p>
                <p>State:{obj.address.state}</p>
                <p>City:{obj.address.city}</p>
                <button>Follow</button>
            </div>
        </div>
    )
}
export default Task1