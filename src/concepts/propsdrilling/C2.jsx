import React from 'react'
import C3 from './C3'

const C2 = ({data}) => {
  let updateval={...data,message:"hello"}
  return (
    <div>
        <C3 data={updateval}/>
    </div>
  )
}

export default C2