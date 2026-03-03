import React from 'react'
import C1 from './C1'
// import C4 from './C4'

const Propsdrilling = () => {
  const msg=
            {
                name:"sundari",
                message:"i love you"
            }
    
  return (
    <div>
        <C1 data={msg}/>
    </div>
  )
}

export default Propsdrilling
