const Ternary_rendering=()=>{
    let value=true
    let per=40
    let theme="darkg"
    return(
        <div>
            {value?<h1>Hellooo</h1>:<h1>Bye</h1>}
            {(per>70)?<p>A grade</p>:(per>50 && per<70)?<p>B grade</p>:(per>35 && per<50)?<p>C grade</p>:<p>Fail</p>}
            {/* //nested ternary operator */}
            <h1 style={theme==="dark"?{backgroundColor:"red"}:{backgroundColor:"blue"}}>Prajakta</h1>
            <div className={`box ${theme==="dark"?"dark":"light"}`}>

            </div>
        </div>
    )
}
export default Ternary_rendering