const Conditional_rendering=()=>{
    //! what is conditional rendering?
    // based upon a codition rendering a component
    //It helps to render a component or element based on a condition
    let value=true
    if(value){
        return(
            <div><h1>Hello</h1></div>
        )
    }
    else{
        return(
            <div><h1>Bye</h1></div>
        )
    }
}
export default Conditional_rendering