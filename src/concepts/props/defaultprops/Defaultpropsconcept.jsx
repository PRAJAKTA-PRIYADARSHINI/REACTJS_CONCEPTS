import Card from "./Card"


const Defaultpropsconcept=()=>{
    let data=[
        {
            username:"sundari",
            age:22
        },
        {
            age:24
        },
        {
            username:"sheela"
        }
    ]
    return(
        <div>
            {
                data.map((ele)=>{
                    return(
                    <Card user={ele}/>
                    )
                })
            }
        </div>
    )
}
export default Defaultpropsconcept