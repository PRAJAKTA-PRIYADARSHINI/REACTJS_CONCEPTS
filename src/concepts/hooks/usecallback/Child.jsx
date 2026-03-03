import React from 'react'

const Child = ({data}) => {
    console.log("child")
    console.log("data")
    // let a=[1,2,3]
    // let b=JSON.parse(JSON.stringify(a))
    // b.push(10)
    // console.log(a)
    // console.log(b)
  return (
    <div>
        <h1>Child</h1>
        <button onClick={data}>delete</button>
    </div>
    
  )
}

export default React.memo(Child)