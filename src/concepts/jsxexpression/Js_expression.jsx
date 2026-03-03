const Js_expression=()=>{
    //JSX expression is used to access the js variables or functions inside the jsx|html
    //syntax->{}
    //!Note- inside the jsx expression is not possible to declare a variable
    //!how to use js functions or how to call js functions
    let user="Prajakta"
    let demo=()=>{
        console.log("demo")
    }
    // demo()
    let is_active=true
    // if(is_active===true){
    //     console.log("true block")
    // }
    // else{
    //     console.log("false block")
    // }
    let arr=['leela','sundari',"mala"]
    return(
        <div>
            <h1>{user}</h1>
            {/* {user}  */}
             {/* directly✅ */}
            {user="behera"} 
            {/* reinitialisation and initialization is possible inside jsx */}
            <br/>
            {/* {user} */}
           
            {/* {
                let val=20; ❌
                declaration is not possible inside jsx
            } */}
            <button onClick={demo}>Click</button>
            {/* react uses synthetic events that is only give the function name no need to call i and it will execute but html uses dom events */}
            {
                is_active?<h1>I am safe</h1>:<h1>I am not safe</h1>
            }
            {
                arr.map((user)=>{
                    return <h1>{user}</h1>
                })
            }
            <h1>{arr[0]}</h1>
            <h1>{arr[1]}</h1>
            {/* to access only small array ele not possible for n number of ele */}
        </div>
    )
}
export default Js_expression