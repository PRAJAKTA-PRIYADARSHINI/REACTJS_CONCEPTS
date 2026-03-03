import React, { createContext } from 'react'
import C1 from './C1'
import A1 from './A1'
import C4 from './C4'
import C2 from './C2'
export const GlobalContext=createContext()


const Contextapi = () => {
    const data={
        name:"sundari",
        message:"i love you"
    }
  return (
    <div>
        {/* <h1>Contextapi</h1> */}
       < GlobalContext.Provider value={data}>  
             <C2/>  
             <A1/>
       </GlobalContext.Provider>
       {/* <A1/> */}

    </div>
  )
}

export default Contextapi